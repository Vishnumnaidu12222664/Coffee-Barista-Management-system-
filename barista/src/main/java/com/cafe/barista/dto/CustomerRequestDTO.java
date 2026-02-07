package com.cafe.barista.dto;

import com.cafe.barista.model.DrinkType;
import lombok.Data;

public class CustomerRequestDTO {
    private String customerName;
    private DrinkType drinkType;
    private boolean gold;
    private boolean regular;

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public DrinkType getDrinkType() { return drinkType; }
    public void setDrinkType(DrinkType drinkType) { this.drinkType = drinkType; }
    public boolean isGold() { return gold; }
    public void setGold(boolean gold) { this.gold = gold; }
    public boolean isRegular() { return regular; }
    public void setRegular(boolean regular) { this.regular = regular; }
}
