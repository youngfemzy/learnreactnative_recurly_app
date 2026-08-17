import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signUp = () => {
  return (
    <View>
      <Text>signUp</Text>
      <Link href="/(Auth)/signIn">
        <Text>Login</Text>
      </Link>
      <Link href="/">
        <Text>Go to Home</Text>
      </Link>
    </View>
  );
};

export default signUp;
