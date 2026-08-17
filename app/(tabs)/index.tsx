import "@/global.css"; // Fixed relative path
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function App() {
  return (
    <>
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-lg font-bold text-success">Hello World</Text>

        <Link
          href="/onboarding"
          className="mt-4 rounded bg-primary text-white px-4 py-2 text-white"
        >
          <Text>Go to Onboarding</Text>
        </Link>

        <Link
          href="/(Auth)/signIn"
          className="mt-4 rounded bg-primary text-white px-4 py-2 text-white"
        >
          <Text>Go to Sign In</Text>
        </Link>

        <Link
          href="/(Auth)/signUp"
          className="mt-4 rounded bg-primary text-white px-4 py-2 text-white"
        >
          <Text>Go to Sign Up</Text>
        </Link>

        <Link
          href="/subscriptions/spotify"
          className="mt-4 rounded bg-primary text-white px-4 py-2 text-white"
        >
          <Text>Go to Spotify Subscription</Text>
        </Link>

        <Link
          href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
          className="mt-4 rounded bg-primary text-white px-4 py-2 text-white"
        >
          <Text>Claude Max Subscription</Text>
        </Link>
      </View>
    </>
  );
}
