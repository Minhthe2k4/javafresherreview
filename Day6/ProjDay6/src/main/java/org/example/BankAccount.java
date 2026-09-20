package org.example;

public class BankAccount {
    private Long accountNumber;
    private String ownerName;
    static int totalAccounts = 0;

    public BankAccount() {
        totalAccounts++;
    }
}
