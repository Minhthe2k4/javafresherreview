package com.ecommerce.sb_ecommerce.controller;

import com.ecommerce.sb_ecommerce.payload.AddressDTO;
import com.ecommerce.sb_ecommerce.service.AddressService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class AddressController {

    @Autowired
    private AddressService addressService;

    @PostMapping("/addresses")
    public ResponseEntity<?> createAddress(@Valid @RequestBody AddressDTO addressDTO) {
        AddressDTO savedAddress = addressService.createAddress(addressDTO);
        return new ResponseEntity<>(savedAddress, HttpStatus.CREATED);
    }

    @GetMapping("/addresses")
    public ResponseEntity<?> getAllAddress() {
        List<AddressDTO> addressDTOList = addressService.getAllAddress();
        return new ResponseEntity<>(addressDTOList, HttpStatus.OK);
    }


    @GetMapping("/addresses/{addressId}")
    public ResponseEntity<?> getAddressById(@PathVariable Long addressId) {
        AddressDTO foundAddressDTO = addressService.findAddressById(addressId);
        return new ResponseEntity<>(foundAddressDTO, HttpStatus.OK);
    }

    @GetMapping("/users/addresses")
    public ResponseEntity<?> getUserAddress() {
        List<AddressDTO> userAddressDTO = addressService.getUserAddress();
        return new ResponseEntity<>(userAddressDTO, HttpStatus.OK);
    }

    @PutMapping("/addresses/{addressId}")
    public ResponseEntity<?> updateAddress(@Valid @RequestBody AddressDTO addressDTO, @PathVariable Long addressId) {
        AddressDTO updatedAddressDTO = addressService.updateAddress(addressId, addressDTO);
        return new ResponseEntity<>(updatedAddressDTO, HttpStatus.OK);
    }

    @DeleteMapping("/addresses/{addressId}")
    public ResponseEntity<?> deleteAddress(@PathVariable Long addressId) {
        String status = addressService.deleteAddress(addressId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
