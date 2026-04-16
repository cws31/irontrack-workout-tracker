#!/bin/bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-arm64
export PATH=$JAVA_HOME/bin:$PATH
cd /app/backend-java
exec mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Xms256m -Xmx512m"
