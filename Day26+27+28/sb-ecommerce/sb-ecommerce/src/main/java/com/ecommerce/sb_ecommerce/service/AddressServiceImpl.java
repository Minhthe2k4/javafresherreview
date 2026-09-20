package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.exceptions.APIException;
import com.ecommerce.sb_ecommerce.exceptions.ResourceNotFoundException;
import com.ecommerce.sb_ecommerce.model.Address;
import com.ecommerce.sb_ecommerce.model.User;
import com.ecommerce.sb_ecommerce.payload.AddressDTO;
import com.ecommerce.sb_ecommerce.repository.AddressRepository;
import com.ecommerce.sb_ecommerce.repository.UserRepository;
import com.ecommerce.sb_ecommerce.utils.AuthUtils;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class AddressServiceImpl implements AddressService {

    @Autowired
    private AuthUtils authUtils;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    @Transactional
    public AddressDTO createAddress(AddressDTO addressDTO) {
        User loginedUser = authUtils.loggedByUser();

        if(loginedUser == null) {
            throw new APIException("Please sign in");
        }

        Address address = modelMapper.map(addressDTO, Address.class);

        address.getUsers().add(loginedUser);
        loginedUser.getAddresses().add(address);

        Address savedAddress = addressRepository.save(address);

        userRepository.save(loginedUser);

        return modelMapper.map(savedAddress, AddressDTO.class);
    }

    @Override
    public List<AddressDTO> getAllAddress() {
        List<Address> addressList = addressRepository.findAll();

        List<AddressDTO> addressDTOList = addressList.stream()
                .map(address -> {
                    AddressDTO addressDTO = modelMapper.map(address, AddressDTO.class);
                    return addressDTO;
                }).toList();

        return addressDTOList;
    }

    @Override
    public AddressDTO findAddressById(Long addressId) {
        Address foundAddress = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "AddressId", addressId));

        return modelMapper.map(foundAddress, AddressDTO.class);
    }

    @Override
    public List<AddressDTO> getUserAddress() {
        User loginedUser = authUtils.loggedByUser();

        if(loginedUser == null) {
            throw new APIException("Please sign in");
        }

        List<Address> addressList = loginedUser.getAddresses();

        List<AddressDTO> addressDTOList = addressList.stream()
                .map(address -> {
                    AddressDTO addressDTO = modelMapper.map(address, AddressDTO.class);
                    return addressDTO;
                }).toList();

        return addressDTOList;

    }

    @Transactional
    @Override
    public AddressDTO updateAddress(Long addressId, AddressDTO addressDTO) {
        Address foundAddress = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "AddressId", addressId));

        foundAddress.setStreet(addressDTO.getStreet());
        foundAddress.setCity(addressDTO.getCity());
        foundAddress.setCountry(addressDTO.getCountry());
        foundAddress.setState(addressDTO.getState());
        foundAddress.setPinCode(addressDTO.getPinCode());
        foundAddress.setBuildingName(addressDTO.getBuildingName());

        Address updatedAddress = addressRepository.save(foundAddress);

        return modelMapper.map(updatedAddress, AddressDTO.class);
    }

    @Override
    @Transactional
    public String deleteAddress(Long addressId) {
        Address foundAddress = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "AddressId", addressId));

        foundAddress.getUsers().forEach(user -> user.getAddresses().remove(foundAddress));

        addressRepository.delete(foundAddress);
        return "Deleted successfully";
    }
}
