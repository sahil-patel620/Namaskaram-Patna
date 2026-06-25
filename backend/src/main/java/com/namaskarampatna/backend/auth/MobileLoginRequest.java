package com.namaskarampatna.backend.auth;

public class MobileLoginRequest {
    private String phone;

    public MobileLoginRequest() {}

    public MobileLoginRequest(String phone) {
        this.phone = phone;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }
}
