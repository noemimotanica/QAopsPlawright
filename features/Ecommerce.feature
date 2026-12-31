Feature: Ecommerce validations
#npx cucumber-js features/ErrorValidations.feature --exit  (run specific file)
#npx cucumber-js --tags "@Regression" --exit  -tags
# npx cucumber-js features/Ecommerce.feature --parallel 2 --exit   (to run paralelly)
#npx cucumber-js features/Ecommerce.feature --parallel 2 --exit --format html:cucumber-report.html (to generate report)
# npx cucumber-js --tags "@Validation" --retry 1 --exit --format html:cucumber-report.html
# cucumber-report.html -copy path for reference
## npm run cucumberregression -> din package.json ca sa rulez script-ul
@Regression
  Scenario: Placing the order
    Given a login to a Ecommerce Application with "noemi8@test.com" and "Albastru56@!"
    When add "ZARA COAT 3" to Cart
    Then verify the "ZARA COAT 3" is displayed in the Cart
    When enter valid details and place the order
    Then verify the order is present in the OrderHistory


#we can run 2 scenarios pararelly in the same file but not 2 different files parallely
    
@Validation
#we use outline for parametrization -mai multe seturi de data pt username si password de exemplu
  Scenario Outline: Placing the order
    Given a login to a Ecommerce2 Application with "<username>" and "<password>"
    Then verify error message is displayed

    Examples:
    | username       | password |
    |noemi8@test.com | Albastru56@!45|
    |hello@test.com | Albast45ru56@!45|