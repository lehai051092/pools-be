# Deploy Using K8S

Using K8S to deploy a project using NestJS

## Install kubectl
Kubectl to interact with K8S via CLI

Linux: https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/

Windows: https://kubernetes.io/docs/tasks/tools/install-kubectl-windows/

## Install kubectx
Kubectx helps in checking the current namespace

https://github.com/ahmetb/kubectx

## Setup
Create the file **kube-root-ca.crt**: Contact phan.ly.huynh@sun-asterisk.com, dao.anh.dung@sun-asterisk.com or INFRA

Setting K8S Config => Add to the config file ~/.kube/config

    kubectl config set-cluster sun-cluster --server=https://sun-k8s-hn-lb.sun-asterisk.vn:6443 --certificate-authority=ca-file 

    kubectl config set-credentials onsen-1467-admin --token "token as above" 

    kubectl config set-context onsen --user onsen-1467-admin --namespace onsen-1467 --cluster sun-cluster

Switch context to the corresponding namespace

    kubectx onsen

Create base64 dockerconfigjson

    kubectl create secret generic onsen-dev-docker-pull --from-file=.dockerconfigjson=${PWD}/.docker/config.json --type=kubernetes.io/dockerconfigjson -n onsen-1467

    kubectl get secret onsen-dev-docker-pull --output="jsonpath={.data.\.dockerconfigjson}" | base64 --encode -o -w

Build Image

    make build ENVIRONMENT=dev -f Makefile.BUILD

Login to private registry

    make login ENVIRONMENT=dev -f Makefile.BUILD

Push Image

    make push ENVIRONMENT=dev -f Makefile.BUILD

Run Migration

    make migration ENVIRONMENT=dev -f Makefile.BUILD

Rollout Restart Deployment

    kubectl rollout restart deployment onsen-be-deployment

Check Deployment history

    kubectl rollout history deployment onsen-be-deployment

Rollback to the previous version

    kubectl rollout undo deployment onsen-be-deployment

Rollback to a specific version

    kubectl rollout undo deployment onsen-be-deployment --to-revision=<revision_number>

Check the status of the Deployment

    kubectl rollout status deployment onsen-be-deployment

Apply Config

    kubectl apply -f k8s/dev/

Delete Config

    kubectl delete -f k8s/dev/

Check list of pods

    kubectl get pods -n onsen-1467

Run new Pods (xxx is the name from the get pods command above)

    kubectl delete pods onsen-1467-xxx -n onsen-1467

Check Pod information

    kubectl describe pod <pod-name>
