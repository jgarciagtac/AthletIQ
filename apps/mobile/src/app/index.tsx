import { getMessages } from '@athletiq/i18n';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const t = getMessages();

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-night">
      <View className="flex-1 justify-center gap-4 px-6">
        <Text className="self-start text-2xl font-extrabold italic text-ink dark:text-night-ink">
          {t.app.name}
        </Text>
        <Text className="text-3xl font-semibold text-ink dark:text-night-ink">{t.home.title}</Text>
        <Text className="text-base text-ink-soft dark:text-night-soft">{t.home.subtitle}</Text>
      </View>
    </SafeAreaView>
  );
}
