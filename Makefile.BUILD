TAG ?= latest
REGISTRY_SUN ?= sun-k8s-private-registry.sun-asterisk.vn
REGISTRY_STG ?= harbor.exploreblocks.io

DEV_IMAGE ?= onsen-1467-dev
STG_IMAGE ?= onsen-1467-stg

ENVIRONMENT ?= dev

.PHONY: login build push migration restart clear

login:
ifeq ($(ENVIRONMENT), dev)
	docker login $(REGISTRY_SUN)
else ifeq ($(ENVIRONMENT), stg)
	docker login $(REGISTRY_STG) -u 'robot$$sun'
endif

build:
ifeq ($(ENVIRONMENT), dev)
	docker build -t $(REGISTRY_SUN)/$(DEV_IMAGE):$(TAG) --target production --cache-from $(REGISTRY_SUN)/$(DEV_IMAGE):$(TAG) .
else ifeq ($(ENVIRONMENT), stg)
	docker buildx build --platform linux/amd64,linux/arm64 -t $(REGISTRY_STG)/tokemon/$(STG_IMAGE):$(TAG) --push --target production --cache-from $(REGISTRY_STG)/tokemon/$(STG_IMAGE):$(TAG) .
endif

push:
ifeq ($(ENVIRONMENT), dev)
	docker push $(REGISTRY_SUN)/$(DEV_IMAGE):$(TAG)
else ifeq ($(ENVIRONMENT), stg)
	docker push $(REGISTRY_STG)/tokemon/$(STG_IMAGE):$(TAG)
endif

restart:
	kubectl rollout restart deployment onsen-be-deployment

migration:
ifeq ($(ENVIRONMENT), dev)
	kubectl -n onsen-1467 exec -it deployment/onsen-be-deployment -- yarn mi:run
else ifeq ($(ENVIRONMENT), stg)
	kubectl -n onsen exec -it deployment/onsen-be-deployment -- yarn mi:run
endif

clear:
	docker builder prune -f
