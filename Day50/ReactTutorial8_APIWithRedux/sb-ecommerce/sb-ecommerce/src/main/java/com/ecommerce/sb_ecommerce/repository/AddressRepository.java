package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.Address;
import com.ecommerce.sb_ecommerce.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface AddressRepository extends JpaRepository<Address, Long> {

    @Query("SELECT address FROM Address address JOIN FETCH address.users user WHERE user.userId = ?1")
    List<Address> findAddressByUser(Long userId);
}
