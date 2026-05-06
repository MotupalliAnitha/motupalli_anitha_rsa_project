package com.evyasense.layer.controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.evyasense.layer.service.CryptoService;

import java.security.KeyPair;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin
@RequestMapping("/api/crypto")
public class CryptoController {

    @Autowired
    private CryptoService cryptoService;

    @PostMapping("/process")
    public Map<String, Object> process(@RequestBody Map<String, String> request) throws Exception {

        String message = request.get("message");

        KeyPair keyPair = cryptoService.generateKeyPair();

        String signature = cryptoService.signMessage(message, keyPair.getPrivate());
        boolean isValid = cryptoService.verifySignature(message, signature, keyPair.getPublic());

        String publicKeyPem = cryptoService.convertToPEM("PUBLIC KEY", keyPair.getPublic().getEncoded());
        String privateKeyPem = cryptoService.convertToPEM("PRIVATE KEY", keyPair.getPrivate().getEncoded());

        Map<String, Object> response = new HashMap<>();
        response.put("publicKey", publicKeyPem);
        response.put("privateKey", privateKeyPem);
        response.put("signature", signature);
        response.put("verification", isValid ? "Signature Valid" : "Signature Invalid");

        return response;
    }
}
