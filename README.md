# Context API Explorer App

This project is a React Native (Expo) application created to practice and understand the use of React Context API. 
The app includes authentication, API data fetching, theme handling, and screen navigation.

## Features
Login using reqres.in API
Authentication handled with Context API
Products fetched from an external API
Product list screen
Product details screen
Light and dark theme support
Global loading indicator
Error handling for API calls
Navigation between screens
Product list rendered using FlatList

## Screens
- Login Screen  
- Product List Screen  
- Product Details Screen  

## Tech Stack
- React Native (Expo)
- TypeScript
- React Context API
- Axios
- React Navigation
- AsyncStorage

## Login Credentials

email:  eve.holt@reqres.in 
pssword : cityslicka

## Screenshots

## Login Screen
screenshots/login.png
screenshots/product.png
screenshots/product details.png

## Description

The user first logs in using the reqres.in authentication API.
After successful login, the app fetches a list of products from an API
and displays them on the product list screen.
When a product is selected, the user is navigated to the product details screen.
The app also allows switching between light and dark themes.

## Setup Instructions

To run this project on your local machine:

```bash
npm install
npx expo start
## then enter email and password.
