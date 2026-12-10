package io.github.socketrocketdocket.playwizard;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.tasks.Task;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;

@CapacitorPlugin(name = "PlayReview")
public class PlayReviewPlugin extends Plugin {

    @PluginMethod
    public void requestReview(PluginCall call) {
        boolean fallbackToStore = Boolean.TRUE.equals(call.getBoolean("fallbackToStore", false));
        ReviewManager manager = ReviewManagerFactory.create(getContext());

        Task<ReviewInfo> request = manager.requestReviewFlow();
        request.addOnCompleteListener(task -> {
            if (task.isSuccessful()) {
                ReviewInfo reviewInfo = task.getResult();
                if (getActivity() == null) {
                    resolveResult(call, false, "no_activity", false);
                    return;
                }
                getActivity().runOnUiThread(() -> {
                    Task<Void> flow = manager.launchReviewFlow(getActivity(), reviewInfo);
                    flow.addOnCompleteListener(flowTask ->
                        resolveResult(call, true, "in_app_review", false)
                    );
                });
            } else {
                if (fallbackToStore) {
                    boolean opened = openPlayStoreInternal();
                    resolveResult(call, opened, opened ? "store_listing" : "unavailable", opened);
                } else {
                    resolveResult(call, false, "unavailable", false);
                }
            }
        });
    }

    @PluginMethod
    public void openStoreListing(PluginCall call) {
        boolean opened = openPlayStoreInternal();
        JSObject ret = new JSObject();
        ret.put("ok", opened);
        ret.put("openedStore", opened);
        call.resolve(ret);
    }

    private void resolveResult(PluginCall call, boolean ok, String mode, boolean openedStore) {
        JSObject ret = new JSObject();
        ret.put("ok", ok);
        ret.put("mode", mode);
        ret.put("openedStore", openedStore);
        call.resolve(ret);
    }

    private boolean openPlayStoreInternal() {
        if (getActivity() == null) return false;
        String pkg = getContext().getPackageName();
        try {
            Intent market = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg));
            market.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getActivity().startActivity(market);
            return true;
        } catch (ActivityNotFoundException e) {
            try {
                Intent web = new Intent(
                    Intent.ACTION_VIEW,
                    Uri.parse("https://play.google.com/store/apps/details?id=" + pkg)
                );
                web.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getActivity().startActivity(web);
                return true;
            } catch (Exception ignored) {
                return false;
            }
        }
    }
}
