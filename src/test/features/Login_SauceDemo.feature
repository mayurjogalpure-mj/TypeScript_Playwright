Feature: Login Sauce Demo
# Week 3 - BDD - Task 1

  @smoke
  Scenario: Validate Login Sauce Demo with standard & locked_out users
    Given user navigates to the Sauce Demo application
    When user enters the "<username>" "<password>" credentials
    Then validate the user "<standard_user>"
    And user logs out from the Sauce Demo application

    Examples:
      | username        | password     |
      | standard_user   | secret_sauce |
      | locked_out_user | secret_sauce |

  Scenario Outline: Add products to Sauce Demo cart
    Given user navigates to the Sauce Demo application
    When user enters the "standard_user" "secret_sauce" credentials
    Then validate the user "standard_user"
    When user adds "<addProductsInCart>" products in the cart
    Then validate "<validateProductsInCart>" products in the cart
    And user logs out from the Sauce Demo application

    Examples:
      | addProductsInCart                                                 | validateProductsInCart                                            |
      | Sauce Labs Backpack,Sauce Labs Bike Light,Sauce Labs Bolt T-Shirt | Sauce Labs Backpack,Sauce Labs Bike Light,Sauce Labs Bolt T-Shirt |

  Scenario Outline: Checkout Sauce Demo products
    Given user navigates to the Sauce Demo application
    When user enters the "standard_user" "secret_sauce" credentials
    Then validate the user "standard_user"
    When user adds "<addProductsInCart>" products in the cart
    Then validate "<validateProductsInCart>" products in the cart
    When user checks out products with "Test", "User" & "123456"
    And user logs out from the Sauce Demo application

    Examples:
      | addProductsInCart                                                 | validateProductsInCart                                            |
      | Sauce Labs Backpack,Sauce Labs Bike Light,Sauce Labs Bolt T-Shirt | Sauce Labs Backpack,Sauce Labs Bike Light,Sauce Labs Bolt T-Shirt |
