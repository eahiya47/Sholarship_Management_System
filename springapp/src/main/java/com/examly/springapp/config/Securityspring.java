// // package com.examly.springapp.config;
// package com.examly.springapp.config;

// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;
// import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// import org.springframework.security.web.SecurityFilterChain;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.security.crypto.password.PasswordEncoder;

// // import org.springframework.context.annotation.Bean;
// // import org.springframework.context.annotation.Configuration;

// @Configuration
// public class Securityspring {
//     @Bean
//     public SecurityFilterChain securityFilterChain(HttpSecurity http)throws Exception{
//         http.csrf(csrf->csrf.disable()).
//         authorizeHttpRequests(auth->auth.requestMatchers("/**").permitAll().anyRequest().authenticated());
    
//        //.authenticate()
//         return http.build();
//     }

//     @Bean
//     public PasswordEncoder PasswordEncoder() {
//         return new BCryptPasswordEncoder();
//     }

// }
