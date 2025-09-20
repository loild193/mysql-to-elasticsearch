const KafkaService = 'KAFKA_SERVICE'

enum KAFKA_TOPICS {
    PRODUCT = 'ecommerce.ecommerce.products',
}

enum KAFKA_GROUP {
    DEBEZIUM_ELASTICSEARCH = 'consumer_debezium_elasticsearch',
}

export { KAFKA_GROUP, KAFKA_TOPICS, KafkaService }
