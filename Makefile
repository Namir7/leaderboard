ifeq (setver,$(firstword $(MAKECMDGOALS)))
  ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
  $(eval $(ARGS):;@:)
endif

SERVICE_NAME:=win-event-consumer
VERSION=$(shell cat version)
COMMITID=$(shell git rev-parse --short HEAD)
DOCKER_TAG=gitlab.admiralgroup.club:9482/flat/$(SERVICE_NAME):${VERSION}

setver:
	@echo "Set service version..."
	@echo -n $(ARGS) > version

dev:
	@echo local testing
	docker compose -f docker-compose.dev.yml up

build: Dockerfile version
	@echo "Build & push docker image with specified tag version"
	DOCKER_BUILDKIT=1 docker build \
		-f Dockerfile -t ${DOCKER_TAG} .

public:
	@echo "Push to gitlab with specified tag version"
	$(MAKE) build
	git tag -a v${VERSION} -m "v${VERSION}"
	git push origin refs/tags/v${VERSION}
	docker push ${DOCKER_TAG}

dev-image:
	@echo $(COMMITID)
	DOCKER_BUILDKIT=1 docker build \
		-f Dockerfile -t ${DOCKER_TAG}-${COMMITID} .
	docker push ${DOCKER_TAG}-${COMMITID}
