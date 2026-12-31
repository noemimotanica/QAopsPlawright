Feature: Ecommerce validations
@Validation
#we use outline for parametrization -mai multe seturi de data pt username si password de exemplu
  Scenario Outline: Placing the order
    Given a login to a Ecommerce2 Application with "<username>" and "<password>"
    Then verify error message is displayed

    Examples:
    | username       | password |
    |noemi8@test.com | Albastru56@!45|
    |hello@test.com | Albast45ru56@!45|