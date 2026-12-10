package io.github.socketrocketdocket.playwizard;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PlayBillingPlugin.class);
        registerPlugin(PlayReviewPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
