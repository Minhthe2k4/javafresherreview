package com.ecommerce.sb_ecommerce.config;


import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.ExternalDocumentation;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    //This code will use auth button which uses JWT bearer token on Swagger UI
    //This defines a swagger or openAPI config bean to customize the API docs
    @Bean
    public OpenAPI customOpenAPI() {
        // Infer that we want to make use of JWT Token and
        // pass it in the HTTP auth header
        SecurityScheme bearerScheme = new SecurityScheme()
                .type(SecurityScheme.Type.HTTP)
                .scheme("bearer")
                .bearerFormat("JWT")
                .description("JWT Bearer Token");

        //The above security scheme is required for all API calls
        SecurityRequirement bearerRequirement = new SecurityRequirement()
                .addList("Bearer Authentication");

        //Collect security config and register it into a bean managed by springboot, allowing
        // Stringdoc OpenAPI to recognize and draw Swagger interface completely
        // Main function: to customize the page
        return new OpenAPI()
                //Use for authorization
                .components(new Components()
                        .addSecuritySchemes("Bearer Authentication", bearerScheme))
                .addSecurityItem(bearerRequirement)

                //Add further info
                .info(
                        new Info()
                                .title("Spring Boot E-commerce API")
                                .version("1.0")
                                .description("This is a springboot proj for ecommerce")
                                .license(new License().name("Apache 2.0").url("https://the.com"))
                                .contact(new Contact()
                                        .name("The")
                                        .email("the@gmail.com")))
                .externalDocs(new ExternalDocumentation()
                        .description("Proj documentation")
                        .url("https://the.com"));
    }
}
