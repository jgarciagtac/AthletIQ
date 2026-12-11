import { getMessages } from '@athletiq/i18n';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const t = getMessages();

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-ink-900">
      <View className="flex-1 justify-center gap-4 px-6">
        <Text className="self-start rounded-pill bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700">
          {t.app.name}
        </Text>
        <Text className="text-3xl font-semibold text-ink-900 dark:text-ink-50">{t.home.title}</Text>
        <Text className="text-base text-ink-600 dark:text-ink-300">{t.home.subtitle}</Text>
      </View>
    </SafeAreaView>
  );
}
