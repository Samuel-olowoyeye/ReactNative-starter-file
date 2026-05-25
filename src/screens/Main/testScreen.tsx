import React from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Icon placeholders ───────────────────────────────────────────────────────
// Replace these with react-native-vector-icons or expo/vector-icons icons
const Icon = ({
  name,
  size = 20,
  color = "#fff",
}: {
  name: string;
  size?: number;
  color?: string;
}) => {
  const map: Record<string, string> = {
    trophy: "🏆",
    search: "🔍",
    bell: "🔔",
    send: "↑",
    request: "↓",
    bank: "🏦",
    spending: "💳",
    income: "💵",
    bills: "📋",
    savings: "💰",
    home: "🏠",
    analytics: "📊",
    scan: "⊡",
    chat: "💬",
    profile: "👤",
    arrow: "›",
    add: "💳",
    flag: "🇺🇸",
  };
  return <Text style={{ fontSize: size, color }}>{map[name] ?? "●"}</Text>;
};

// ─── Data ────────────────────────────────────────────────────────────────────
const TRANSACTIONS = [
  {
    id: "1",
    label: "Spending",
    amount: "-$500",
    color: "#E53E3E",
    icon: "spending",
    bg: "#EBF4FF",
  },
  {
    id: "2",
    label: "Income",
    amount: "$3000",
    color: "#38A169",
    icon: "income",
    bg: "#F0FFF4",
  },
  {
    id: "3",
    label: "Bills",
    amount: "-$800",
    color: "#E53E3E",
    icon: "bills",
    bg: "#FFFBEB",
  },
  {
    id: "4",
    label: "Savings",
    amount: "$1000",
    color: "#D97706",
    icon: "savings",
    bg: "#FFF7ED",
  },
];

// const NAV_ITEMS = [
//   { id: "home", icon: "home", label: "Home" },
//   { id: "analytics", icon: "analytics", label: "Stats" },
//   { id: "scan", icon: "scan", label: "Scan" },
//   { id: "chat", icon: "chat", label: "Chat" },
//   { id: "profile", icon: "profile", label: "Me" },
// ];

// ─── Sub-components ──────────────────────────────────────────────────────────
const QuickAction = ({
  icon,
  label,
  iconBg,
}: {
  icon: string;
  label: string;
  iconBg: string;
}) => (
  <TouchableOpacity style={styles.quickAction} activeOpacity={0.75}>
    <View style={[styles.quickIconWrap, { backgroundColor: iconBg }]}>
      <Icon name={icon} size={22} color="#fff" />
    </View>
    <Text style={styles.quickLabel}>{label}</Text>
  </TouchableOpacity>
);

const TransactionRow = ({
  label,
  amount,
  color,
  icon,
  bg,
}: {
  label: string;
  amount: string;
  color: string;
  icon: string;
  bg: string;
}) => (
  <TouchableOpacity style={styles.txRow} activeOpacity={0.7}>
    <View style={[styles.txIconWrap, { backgroundColor: bg }]}>
      <Icon name={icon} size={20} color={color} />
    </View>
    <Text style={styles.txLabel}>{label}</Text>
    <Text style={[styles.txAmount, { color }]}>{amount}</Text>
    <Icon name="arrow" size={18} color="#C4C4C4" />
  </TouchableOpacity>
);

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function TestScreen() {
  // const [activeNav, setActiveNav] = useState("home");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#3B4BF9" />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* ── Hero / Balance ─────────────────────────────────────── */}
        <View style={styles.hero}>
          {/* Top bar */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.topIcon}>
              <Icon name="trophy" size={20} color="#fff" />
            </TouchableOpacity>

            <View style={styles.searchBar}>
              <Icon name="search" size={14} color="#aaa" />
              <Text style={styles.searchHint}>Search &quot;Payments&quot;</Text>
            </View>

            <TouchableOpacity style={styles.topIcon}>
              <Icon name="bell" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Currency */}
          <TouchableOpacity style={styles.currencyRow} activeOpacity={0.8}>
            <Icon name="flag" size={16} />
            <Text style={styles.currencyText}>US Dollar</Text>
            <Text style={styles.chevron}>▾</Text>
          </TouchableOpacity>

          {/* Balance */}
          <Text style={styles.balanceAmount}>$20,000</Text>
          <Text style={styles.balanceLabel}>Available Balance</Text>

          {/* Add Money */}
          <TouchableOpacity style={styles.addMoneyBtn} activeOpacity={0.85}>
            <Icon name="add" size={16} color="#3B4BF9" />
            <Text style={styles.addMoneyText}>Add Money</Text>
          </TouchableOpacity>

          {/* Quick actions */}
          <View style={styles.quickRow}>
            <QuickAction icon="send" label="Send" iconBg="#3B4BF9" />
            <View style={styles.quickDivider} />
            <QuickAction icon="request" label="Request" iconBg="#F6A623" />
            <View style={styles.quickDivider} />
            <QuickAction icon="bank" label="Bank" iconBg="#F6A623" />
          </View>
        </View>

        {/* ── Card sheet ─────────────────────────────────────────── */}
        <View style={styles.sheet}>
          {/* Transaction header */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Transaction</Text>
            <TouchableOpacity>
              <Icon name="arrow" size={22} color="#555" />
            </TouchableOpacity>
          </View>

          {/* Transaction list */}
          {TRANSACTIONS.map((tx, idx) => (
            <React.Fragment key={tx.id}>
              <TransactionRow {...tx} />
              {idx < TRANSACTIONS.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}

          {/* bottom padding so last item clears nav bar */}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* ── Bottom navigation ──────────────────────────────────── */}
      {/* <View style={styles.navBar}>
        {NAV_ITEMS.map((item) => {
          const active = activeNav === item.id;
          const isCenter = item.id === "scan";
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setActiveNav(item.id)}
              style={[styles.navItem, isCenter && styles.navCenterWrap]}
              activeOpacity={0.7}
            >
              {isCenter ? (
                <View style={styles.navCenterBtn}>
                  <Icon name={item.icon} size={26} color="#fff" />
                </View>
              ) : (
                <Icon
                  name={item.icon}
                  size={22}
                  color={active ? "#3B4BF9" : "#9CA3AF"}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View> */}
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const HERO_BG = "#3B4BF9";
// const SHEET_R = 28;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: HERO_BG,
  },

  // ── Hero
  hero: {
    backgroundColor: HERO_BG,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 16 : 8,
    paddingBottom: 100,
    alignItems: "center",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 24,
    gap: 10,
  },
  topIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 9,
    gap: 8,
  },
  searchHint: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: "400",
  },
  currencyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 8,
  },
  currencyText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  chevron: {
    color: "#fff",
    fontSize: 12,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 4,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    marginBottom: 24,
  },
  addMoneyBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 30,
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  addMoneyText: {
    color: "#3B4BF9",
    fontWeight: "700",
    fontSize: 15,
  },

  // ── Sheet
  sheet: {
    backgroundColor: "#F7F8FC",
    marginTop: 0,
    paddingTop: 80,
    paddingHorizontal: 20,
    minHeight: 600,
    zIndex: 100,
  },

  // ── Quick actions
  quickRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginTop: 280,
    position: "absolute",
    zIndex: 200,
    paddingVertical: 18,
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  quickAction: {
    flex: 1,
    alignItems: "center",
    gap: 8,
  },
  quickIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
  quickDivider: {
    width: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 4,
  },

  // ── Section header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  // ── Transactions
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  txIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  txLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  txAmount: {
    fontSize: 15,
    fontWeight: "700",
    marginRight: 4,
  },
  divider: {
    height: 0, // rows already have marginBottom; set to 0 or remove
  },

  // ── Nav bar
  navBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
    paddingTop: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navCenterWrap: {
    marginTop: -28,
  },
  navCenterBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#3B4BF9",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#3B4BF9",
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
