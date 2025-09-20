import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common'
import { ElasticsearchService } from '@nestjs/elasticsearch'
import { ACTION } from 'src/constant/debezium'
import { INDEX } from 'src/constant/elasticsearch'
import { KAFKA_GROUP, KAFKA_TOPICS } from 'src/constant/kafka'
import { createConsumer, EachMessagePayload, KafkaConsumer } from '../common/kafka/myKafkaClient'

@Injectable()
export class SyncService implements OnModuleDestroy, OnApplicationBootstrap {
    private readonly logger = new Logger(SyncService.name)

    private kafkaConsumer: KafkaConsumer

    constructor(private readonly esService: ElasticsearchService) {}

    async onApplicationBootstrap() {
        this.kafkaConsumer = createConsumer(KAFKA_GROUP.DEBEZIUM_ELASTICSEARCH)

        await Promise.all([this.kafkaConsumer.connect()])

        await this.kafkaConsumer.subscribe({
            topic: KAFKA_TOPICS.PRODUCT,
        })

        this.handleProductMessage()
    }

    async onModuleDestroy() {
        await this.kafkaConsumer.disconnect()
    }

    async handleProductMessage() {
        await this.kafkaConsumer.run({
            eachMessage: async (payload: EachMessagePayload) => {
                this.logger.log('Received product message')
                // Handle the product message
                if (!payload.message?.value) {
                    return // acknowledge the message to Kafka
                }

                const decode = payload.message.value
                const json = JSON.parse(decode.toString()) as { op: ACTION; after: any; before: any }

                const { op, after, before } = json
                const docId = after?.id || before?.id

                try {
                    if (op == ACTION.CREATE || op == ACTION.UPDATE) {
                        await this.esService.index({
                            index: INDEX.PRODUCT,
                            id: docId.toString(),
                            document: after,
                        })
                    } else if (op == ACTION.DELETE) {
                        await this.esService.delete({
                            index: INDEX.PRODUCT,
                            id: docId.toString(),
                        })
                    }
                    this.logger.log(`Synchronized product ID ${docId} with action ${op} to Elasticsearch`)
                } catch (error) {
                    this.logger.error('Error handling product message:', error)
                }
            },
        })
    }
}
