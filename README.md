# Data synchronization from MySQL to Elastisearch

This project demonstrates how to synchronize data from a MySQL database to an Elasticsearch instance using Debezium and Kafka Connect. It includes Docker configurations for setting up the necessary services.

## Prerequisites

- Docker and Docker Compose installed on your machine.

## Services Included

- MySQL: The source database.
- Elasticsearch: The target search engine.
- Kafka: The messaging system.
- Zookeeper: Required by Kafka.
- Debezium: For capturing changes in MySQL.
- Kafka Connect: For connecting Debezium to Elasticsearch.
- JMX Exporter: For monitoring Debezium/Kafka Connect.

## Setup Instructions

1. Install Docker and Docker Compose on your machine.
2. After running services by Docker Compose, you MUST create a MySQL user and grant all necessary priviledges:
   _Note: You can create user for any host by replace `localhost` by `%` (for any host) or `192.168.1.1` (or any IPv4 for specify IP)_

```mysql
CREATE USER 'mysqluser'@'localhost' IDENTIFIED BY 'mysqlpw';
```

```mysql
GRANT SELECT, RELOAD, SHOW DATABASES, REPLICATION SLAVE, REPLICATION CLIENT ON *.* TO 'mysqluser'@'localhost' [IDENTIFIED BY 'mysqlpw'];
```

```mysql
FLUSH PRIVILEGES;
```

3. Register a debezium client for MySQL CDC (Change Data Capture):

```sh
curl -i -X POST -H "Accept:application/json" -H "Content-Type:application/json" localhost:8083/connectors/ -d @debezium/register-mysql.json
```

### Grafana dashboard:

- MySQL: id `14031`
- Kafka: id `7589`
  _Note: You may have to change the variables in setting for the `job` and `instance` variables from `kafka_current_offset` to `kafka_broker_info`_
- Debezium: using JSON file from `https://github.com/debezium/debezium-examples/blob/main/monitoring/debezium-grafana/debezium-dashboard.json`
  _Note: You may have to change the datasource uid in the JSON config file from `prometheus` to `Prometheus` corresponding to your prometheus datasource configuration in Grafana_
- MySQL connector: using JSON file from `https://github.com/debezium/debezium-examples/blob/main/monitoring/debezium-grafana/debezium-mysql-connector-dashboard.json`
  _Note: You may have to change the datasource uid in the JSON config file from `prometheus` to `Prometheus` corresponding to your prometheus datasource configuration in Grafana_
- Elasticsearch: id `14191`

### NestJS app:

1. Create new migration:

```sh
npm run migration:create --name=[xxx]
```

2. Run all migrations:

```sh
npm run migration:run
```
