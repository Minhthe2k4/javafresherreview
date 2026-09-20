package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.payload.AddressDTO;
import jakarta.validation.Valid;

import java.util.List;

public interface AddressService {
    AddressDTO createAddress(AddressDTO addressDTO);

    List<AddressDTO> getAllAddress();

    AddressDTO findAddressById(Long addressId);

    List<AddressDTO> getUserAddress();

    AddressDTO updateAddress(Long addressId, @Valid AddressDTO addressDTO);

    String deleteAddress(Long addressId);
}
