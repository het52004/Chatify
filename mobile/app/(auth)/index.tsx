import { Button, View } from "react-native";
import signupStyle from "../../styles/auth_styles/signup"
import { useSocialAuth } from "../../hooks/useSocialAuth"

export default function AuthScreen() {
  const { loading, handleSocialAuth } = useSocialAuth();
  return (
    <View style={signupStyle.container}>
      <Button
        title="Continue with Google"
        color="#4285F4"
        onPress={() => handleSocialAuth("oauth_google")}
      />
    </View>
  );
}