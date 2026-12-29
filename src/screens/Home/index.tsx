import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';

import { border, colors, fontSize, spacing } from '@/theme';
import { Button, SafeAreaView, Text } from '@/components';
import { useUserStore } from '@/stores';
import { usePostsQuery } from '@/services/posts';

const Home = () => {
  const email = useUserStore(state => state.email);
  const logout = useUserStore(state => state.logout);
  const { t } = useTranslation(['example']);
  const postsQuery = usePostsQuery();

  const onPress = () => {
    logout();
  };

  const onChangeLanguage = (lang: 'vi' | 'en') => {
    i18next.changeLanguage(lang).catch(() => {
      // Handle error here
    });
  };

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.text}>{t('helloUser', { name: email })}</Text>
        <TouchableOpacity
          style={styles.langBtn}
          onPress={() =>
            onChangeLanguage(i18next.language === 'vi' ? 'en' : 'vi')
          }>
          <Text style={styles.langText}>
            {t('changeLanguage', { language: i18next.language })}
          </Text>
        </TouchableOpacity>
        <View style={styles.sampleBox}>
          <Text style={styles.sampleTitle}>{t('querySampleTitle')}</Text>
          {postsQuery.isPending ? <ActivityIndicator /> : null}
          {postsQuery.isError ? (
            <Text style={styles.sampleError}>
              {postsQuery.error instanceof Error
                ? postsQuery.error.message
                : t('requestFailed')}
            </Text>
          ) : null}
          {postsQuery.isSuccess ? (
            <Text style={styles.sampleBody} numberOfLines={2}>
              {postsQuery.data[0]?.title ?? t('noTitle')}
            </Text>
          ) : null}
        </View>
        <Button text={t('logout')} onPress={onPress} />
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  text: {
    ...fontSize.md,
    color: colors.text,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtn: {
    padding: spacing.sm,
    marginVertical: spacing.md,
    backgroundColor: colors.palette.angry100,
    borderRadius: border.radius,
  },
  langText: {
    ...fontSize.xs,
  },
  sampleBox: {
    width: '88%',
    maxWidth: 400,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: border.radius,
    backgroundColor: colors.palette.neutral200,
  },
  sampleTitle: {
    ...fontSize.sm,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sampleBody: {
    ...fontSize.sm,
    color: colors.text,
  },
  sampleError: {
    ...fontSize.sm,
    color: colors.palette.angry500,
  },
});
