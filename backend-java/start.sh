#!/bin/bash
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-arm64
export PATH=$JAVA_HOME/bin:$PATH
cd /app/backend-java
exec java -Xms256m -Xmx512m -jar target/workout-tracker-api-1.0.0.jar
