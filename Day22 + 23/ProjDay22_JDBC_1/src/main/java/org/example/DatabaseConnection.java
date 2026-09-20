package org.example;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

//Khong duoc de try/catch trong class nhu vay
public class DatabaseConnection {
    private String username = "root";
    private String password = "Nguyenminhthe19032004:)";
    private String url = "jdbc:mysql://localhost:3306/studentdb";
//    private Connection connection = null; k can bien toan cuc => khi tao deu se tao conection moi


    //Create function getConnection()
    public Connection getConnection() {
        try {
            return DriverManager.getConnection(url, username, password);
        } catch (SQLException ex) {
            throw new RuntimeException(ex);
        }
    }
}
