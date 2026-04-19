import UIKit
import React

class ExternalSceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = (scene as? UIWindowScene) else { return }

        // Only handle external displays
        guard session.role == .windowSceneSessionRoleExternalDisplay else { return }

        let window = UIWindow(windowScene: windowScene)
        
        // Initialize React Native Root View
        let bridge = (UIApplication.shared.delegate as? AppDelegate)?.bridge
        let rootView = RCTRootView(
            bridge: bridge!,
            moduleName: "iOSDesktop",
            initialProperties: ["isExternal": true]
        )
        
        rootView.backgroundColor = UIColor.black

        let rootViewController = UIViewController()
        rootViewController.view = rootView
        window.rootViewController = rootViewController
        
        self.window = window
        window.makeKeyAndVisible()
    }
}
