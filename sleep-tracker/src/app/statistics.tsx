import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRecords } from '../context/RecordsContext';

// Reusable statistics card
function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export default function StatisticsScreen() {
  // Access sleep entries from shared state
  const { records: entries, loading, error } = useRecords();

  // Calculate average sleep quality
  const averageQuality =
    entries.length > 0
      ? (
          entries.reduce((total, entry) => total + entry.rating, 0) /
          entries.length
        ).toFixed(1)
      : '0.0';

  // Filter entries that contain bedtime information
  const bedTimeEntries = entries.filter(
    (entry) => entry.details?.bedTime
  );

  // Calculate average bedtime
  const averageBedTime =
    bedTimeEntries.length > 0
      ? (() => {
          const totalMinutes = bedTimeEntries.reduce((total, entry) => {
            const [hours, minutes] = (entry.details?.bedTime ?? '00:00')
              .split(':')
              .map(Number);

            let bedMinutes = hours * 60 + minutes;

            // Handle bedtimes after midnight
            if (hours < 12) {
              bedMinutes += 24 * 60;
            }

            return total + bedMinutes;
          }, 0);

          const averageMinutes =
            Math.round(totalMinutes / bedTimeEntries.length) % (24 * 60);

          const hours = Math.floor(averageMinutes / 60);
          const minutes = averageMinutes % 60;

          return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
        })()
      : '--:--';

  // Filter entries that contain wake time information
  const wakeTimeEntries = entries.filter(
    (entry) => entry.details?.wakeTime
  );

  // Calculate average wake time
  const averageWakeTime =
    wakeTimeEntries.length > 0
      ? (() => {
          const totalMinutes = wakeTimeEntries.reduce((total, entry) => {
            const [hours, minutes] = (entry.details?.wakeTime ?? '00:00')
              .split(':')
              .map(Number);

            return total + hours * 60 + minutes;
          }, 0);

          const averageMinutes =
            Math.round(totalMinutes / wakeTimeEntries.length) % (24 * 60);

          const hours = Math.floor(averageMinutes / 60);
          const minutes = averageMinutes % 60;

          return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
        })()
      : '--:--';

  // Calculate average sleep duration
  const averageDuration =
    entries.length > 0
      ? (
          entries.reduce((total, entry) => total + entry.value, 0) /
          entries.length
        ).toFixed(1)
      : '0.0';

  // Calculate total sleep entries
  const totalEntries = entries.length;

  // Dynamic statistics cards
  const statistics = [
    { title: 'Average Sleep Quality', value: `${averageQuality} / 5` },
    { title: 'Average Time to Bed', value: averageBedTime },
    { title: 'Average Wake Time', value: averageWakeTime },
    { title: 'Total Sleep Entries', value: totalEntries.toString() },
    { title: 'Average Sleep Duration', value: `${averageDuration} hours` },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sleep Statistics</Text>

      <Text style={styles.description}>
        Your sleep overview based on recorded sleep entries.
      </Text>

      {loading ? (
        <Text style={styles.message}>Loading sleep statistics...</Text>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : entries.length === 0 ? (
        <Text style={styles.message}>No sleep entries found.</Text>
      ) : (
        <View style={styles.grid}>
          {statistics.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
            />
          ))}
        </View>
      )}

      <Link href="/" style={styles.backButton}>
        Back to Home
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F4F7FB',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#243B53',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#627D98',
    marginBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    width: '48%',
    minWidth: 140,
  },
  statTitle: {
    fontSize: 15,
    color: '#627D98',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#243B53',
  },
  message: {
    fontSize: 16,
    color: '#627D98',
    marginTop: 20,
  },
  error: {
    fontSize: 16,
    color: 'red',
    marginTop: 20,
  },
  backButton: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#4F6DDE',
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});