#Use an official Maven image
FROM maven:3.9.6-eclipse-temurin-21 AS build

#Set the working directory
WORKDIR /app

#Copy and Install the Dependencies
COPY pom.xml .
RUN mvn dependency:go-offline

#Copy the Source Code and Build the Application
COPY src ./src
RUN mvn clean package -DskipTests

#Use an official OpenJDK image
FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

#Copy and Build JAR file
COPY --from=build /app/target/maze-be-0.0.1-SNAPSHOT.jar .

#Expose Port
EXPOSE 8080

#Command to Run
ENTRYPOINT ["java", "-jar", "/app/maze-be-0.0.1-SNAPSHOT.jar"]