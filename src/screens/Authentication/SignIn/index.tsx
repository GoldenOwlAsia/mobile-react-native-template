import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, SafeAreaView, Text, TextInput } from '@/components';
import { colors, fontSize, spacing } from '@/theme';
import { useUserStore } from '@/stores';

const SignIn = () => {
  const { t } = useTranslation(['signIn']);
  const login = useUserStore(state => state.login);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const onSubmit = () => {
    login(email);
  };

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.title}>{t('title')}</Text>
        <View>
          <Text style={styles.subtitle}>{t('email')}</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.emailInput}
          />
          <Text style={styles.subtitle}>{t('password')}</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        <Button text={t('submit')} style={styles.button} onPress={onSubmit} />
      </View>
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  title: {
    ...fontSize.xxl,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  subtitle: {
    ...fontSize.sm,
    color: colors.text,
  },
  emailInput: {
    marginBottom: spacing.sm,
  },
  button: {
    marginTop: spacing.xl,
  },
});
