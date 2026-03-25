import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';

import 'services/api_service.dart';
import 'services/auth_service.dart';
import 'services/donation_service.dart';
import 'services/feed_service.dart';
import 'services/reward_service.dart';
import 'screens/auth/login_screen.dart';
import 'screens/auth/register_screen.dart';
import 'screens/auth/otp_screen.dart';
import 'screens/home/home_screen.dart';
import 'screens/donations/donations_screen.dart';
import 'screens/donations/create_donation_screen.dart';
import 'screens/feed/feed_screen.dart';
import 'screens/feed/create_post_screen.dart';
import 'screens/profile/profile_screen.dart';
import 'screens/profile/rewards_screen.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        Provider<ApiService>(create: (_) => ApiService()),
        ChangeNotifierProxyProvider<ApiService, AuthService>(
          create: (context) => AuthService(context.read<ApiService>()),
          update: (_, api, previous) => previous ?? AuthService(api),
        ),
        ChangeNotifierProxyProvider<ApiService, DonationService>(
          create: (context) => DonationService(context.read<ApiService>()),
          update: (_, api, previous) => previous ?? DonationService(api),
        ),
        ChangeNotifierProxyProvider<ApiService, FeedService>(
          create: (context) => FeedService(context.read<ApiService>()),
          update: (_, api, previous) => previous ?? FeedService(api),
        ),
        ChangeNotifierProxyProvider<ApiService, RewardService>(
          create: (context) => RewardService(context.read<ApiService>()),
          update: (_, api, previous) => previous ?? RewardService(api),
        ),
      ],
      child: const DonorlyApp(),
    ),
  );
}

class DonorlyApp extends StatelessWidget {
  const DonorlyApp({super.key});

  @override
  Widget build(BuildContext context) {
    final router = GoRouter(
      initialLocation: '/login',
      redirect: (context, state) {
        final authService = context.read<AuthService>();
        final isAuth = authService.apiService.isAuthenticated;

        final isLoggingIn = state.matchedLocation == '/login' ||
            state.matchedLocation == '/register' ||
            state.matchedLocation == '/verify-otp';

        if (!isAuth && !isLoggingIn) return '/login';
        if (isAuth && isLoggingIn) return '/home';
        return null;
      },
      refreshListenable: context.read<AuthService>(),
      routes: [
        GoRoute(
          path: '/login',
          builder: (context, state) => const LoginScreen(),
        ),
        GoRoute(
          path: '/register',
          builder: (context, state) => const RegisterScreen(),
        ),
        GoRoute(
          path: '/verify-otp',
          builder: (context, state) {
            final phone = state.extra as String? ?? '';
            return OtpScreen(phoneNumber: phone);
          },
        ),
        GoRoute(
          path: '/home',
          builder: (context, state) => const HomeScreen(),
        ),
        GoRoute(
          path: '/donations',
          builder: (context, state) => const DonationsScreen(),
        ),
        GoRoute(
          path: '/create-donation',
          builder: (context, state) => const CreateDonationScreen(),
        ),
        GoRoute(
          path: '/feed',
          builder: (context, state) => const FeedScreen(),
        ),
        GoRoute(
          path: '/create-post',
          builder: (context, state) => const CreatePostScreen(),
        ),
        GoRoute(
          path: '/profile',
          builder: (context, state) => const ProfileScreen(),
        ),
        GoRoute(
          path: '/rewards',
          builder: (context, state) => const RewardsScreen(),
        ),
      ],
    );

    return MaterialApp.router(
      title: 'Donorly Tracker',
      theme: ThemeData(
        primaryColor: const Color(0xFFD32F2F),
        scaffoldBackgroundColor: Colors.white,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFD32F2F),
          primary: const Color(0xFFD32F2F),
          surface: Colors.white,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFFD32F2F),
          foregroundColor: Colors.white,
          elevation: 4,
          centerTitle: true,
          shadowColor: Colors.black26,
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFFD32F2F),
            foregroundColor: Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(8),
            ),
          ),
        ),
        useMaterial3: true,
      ),
      routerConfig: router,
    );
  }
}
