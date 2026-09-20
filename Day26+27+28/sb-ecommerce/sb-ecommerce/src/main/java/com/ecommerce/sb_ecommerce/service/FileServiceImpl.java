package com.ecommerce.sb_ecommerce.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class FileServiceImpl implements FileService {
    @Override
    public String uploadImage(String path, MultipartFile file) throws IOException {
        //Get the file name of current / original file
        String originalFileName = file.getOriginalFilename();

        //Generate a unique file name
        String randomId = UUID.randomUUID().toString();

        //Create file path
        String extension =  originalFileName.substring(originalFileName.lastIndexOf('.'));
        String fileName = randomId.concat(extension);
        String filePath = path + File.separator + fileName; //File.separator is equivalent to '/'

        //Check if path exist and create
        File folder = new File(path);
        if(!folder.exists()) {
            folder.mkdirs(); // Use mkdirs() to create parent directories if needed
        }

        //Upload to server
        Files.copy(file.getInputStream(), Paths.get(filePath));

        //Return filename
        return fileName;
    }
}
