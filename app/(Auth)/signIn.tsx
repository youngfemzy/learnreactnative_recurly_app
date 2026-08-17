import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signIn = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Link href="/(Auth)/signUp">
        <Text>Create Account</Text>
      </Link>
      <Link href="/">
        <Text>Go to Home</Text>
      </Link>
    </View>
  );
};

export default signIn;
