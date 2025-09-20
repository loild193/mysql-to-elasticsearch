import ConfluentKafka from '@confluentinc/kafka-javascript'
import { Logger } from '@nestjs/common'
import { KAFKA_GROUP } from 'src/constant/kafka'
// eslint-disable-next-line
// const { Kafka, ErrorCodes } = require('@confluentinc/kafka-javascript').KafkaJS

export type KafkaConsumer = ConfluentKafka.KafkaJS.Consumer
export type KafkaProducer = ConfluentKafka.KafkaJS.Producer
export type Message = ConfluentKafka.KafkaJS.Message
export type EachMessagePayload = ConfluentKafka.KafkaJS.EachMessagePayload
export type EachBatchPayload = ConfluentKafka.KafkaJS.EachBatchPayload
export type ConsumerConfig = ConfluentKafka.KafkaJS.ConsumerConstructorConfig
export type ProducerConfig = ConfluentKafka.KafkaJS.ProducerConstructorConfig

const logger = new Logger('ConfluentKafka')

function createKafka(): ConfluentKafka.KafkaJS.Kafka {
    const [mechanism, username, password] = [
        process.env.KAFKA_MECHANISM,
        process.env.KAFKA_USERNAME,
        process.env.KAFKA_PASSWORD,
    ]

    const config = {
        kafkaJS: {
            brokers: String(process.env.KAFKA_BROKERS).split(','),
            clientId: process.env.SERVICE_NAME || 'unknown',
        },
    }

    if (mechanism && username && password) {
        ;(config.kafkaJS as any).sasl = {
            mechanism,
            username,
            password,
        }
    }

    return new ConfluentKafka.KafkaJS.Kafka(config)
}

export function createProducer(config?: ProducerConfig): KafkaProducer {
    const kafka = createKafka()

    return kafka.producer({
        acks: 1,
        'linger.ms': 0,
        'compression.type': 'lz4',
        ...config,
    })
}

export function createConsumer(groupName: KAFKA_GROUP, config?: ConsumerConfig): KafkaConsumer {
    const groupId = [groupName, process.env.KAFKA_GROUP_SUFFIF].filter(Boolean).join('_')
    // Set up signals for a graceful shutdown.
    const disconnect = () => {
        logger.debug(`Graceful shutdown kafka consumer groupId: ${groupId}`)

        process.off('SIGINT', disconnect)
        process.off('SIGTERM', disconnect)

        consumer
            .commitOffsets()
            .finally(() => consumer.disconnect())
            .finally(() => console.debug(`Disconnected group ${groupId} successfully`))
    }

    process.on('SIGINT', disconnect)
    process.on('SIGTERM', disconnect)

    const consumer = createKafka().consumer({
        'group.id': groupId,
        'auto.offset.reset': 'earliest',
        'enable.partition.eof': true,
        rebalance_cb: (err: any, assignment: any) => {
            switch (err.code) {
                case ConfluentKafka.KafkaJS.ErrorCodes.ERR__ASSIGN_PARTITIONS:
                    break

                case ConfluentKafka.KafkaJS.ErrorCodes.ERR__REVOKE_PARTITIONS:
                    logger.debug(`Revoked partitions ${JSON.stringify(assignment)}`)

                    break
                default:
                    console.error('Error code', err.code, err)
            }
        },
        ...config,
    })

    logger.verbose(`Create kafka consumer groupId: ${groupId}`)

    return consumer
}
