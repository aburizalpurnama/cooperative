create-migration:
	migrate create -ext .sql -seq -dir ./$(SERVICE_NAME)/database/migrations $(MIGRATION_NAME)

build:
	encore build docker --config infra-config.json ${IMAGE_NAME}:${TAG}