import { useState } from "react"
import { useSSO } from "@clerk/clerk-expo"
import { Alert } from "react-native";

export const useSocialAuth = () => {
    const [loading, setLoading] = useState(false)
    const { startSSOFlow } = useSSO();
    const handleSocialAuth = async (strategy) => {
        setLoading(true);
        try {
            const { createdSessionId, setActive } = await startSSOFlow({ strategy });
            if (createdSessionId && setActive) {
                await setActive({ session: createdSessionId });
            }
        } catch (err) {
            console.log("Error in social auth", err);
            const provider = strategy === "oauth_google" ? "Google" : "Apple";
            Alert.alert("Error", `Failed to sign in with ${provider}. Please try again.`);
        } finally {
            setLoading(false);
        }
    };
    return { loading, handleSocialAuth }
}