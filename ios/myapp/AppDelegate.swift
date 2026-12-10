import UIKit
import Firebase

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  // The app window lives in SceneDelegate. This stays nil, but
  // @react-native-firebase/messaging reads `delegate.window` at launch and
  // crashes (unrecognized selector) if the property does not exist.
  var window: UIWindow?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    FirebaseApp.configure()
    return true
  }
}
