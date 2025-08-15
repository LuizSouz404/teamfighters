import { ReactNode } from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { StyleSheet } from "react-native";

interface ButtonProps extends TouchableOpacityProps {
    children: ReactNode;
}

export function Button({children, ...rest}: ButtonProps) {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            style={[
                styles.container,
                {
                    opacity: rest.disabled ? 0.5 : 1
                }
            ]}
            {...rest}
        >
            {children}
        </TouchableOpacity>
    )
}


export const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'stretch'
    }
})