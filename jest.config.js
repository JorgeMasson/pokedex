module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!((@)?react-native|@react-native-community|@react-navigation|@reduxjs|react-redux|immer|redux|redux-thunk|reselect)/)',
  ],
};
