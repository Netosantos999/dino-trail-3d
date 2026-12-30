package com.dinotrail.levi;

import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private volatile String activeVoiceLabel = "Voz Feminina (Android)";
    private final List<Voice> rankedFemaleVoices = new ArrayList<>();
    private int selectedVoiceIdx = 0;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        initNativeTTS();

        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new AndroidTTSBridge(), "AndroidTTS");
        }
    }

    private void initNativeTTS() {
        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) {
                ttsReady = false;
                return;
            }

            Locale ptBr = Locale.forLanguageTag("pt-BR");
            int langResult = tts.setLanguage(ptBr);
            if (langResult == TextToSpeech.LANG_MISSING_DATA || langResult == TextToSpeech.LANG_NOT_SUPPORTED) {
                tts.setLanguage(Locale.forLanguageTag("pt"));
            }

            rankPtBrVoices();
            if (!rankedFemaleVoices.isEmpty()) {
                applyVoiceAtIndex(0);
            }

            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override
                public void onStart(String utteranceId) {
                    notifyJsTTSEvent(utteranceId, "start");
                }

                @Override
                public void onDone(String utteranceId) {
                    notifyJsTTSEvent(utteranceId, "done");
                }

                @Override
                @SuppressWarnings("deprecation")
                public void onError(String utteranceId) {
                    notifyJsTTSEvent(utteranceId, "error");
                }

                @Override
                public void onError(String utteranceId, int errorCode) {
                    notifyJsTTSEvent(utteranceId, "error");
                }
            });

            ttsReady = true;
            mainHandler.post(() -> {
                WebView webView = getWebViewSafe();
                if (webView != null) {
                    webView.evaluateJavascript("window.__onAndroidTTSReady && window.__onAndroidTTSReady()", null);
                }
            });
        });
    }

    private WebView getWebViewSafe() {
        return this.bridge != null ? this.bridge.getWebView() : null;
    }

    private void notifyJsTTSEvent(String utteranceId, String eventType) {
        final String js =
            "window.__onAndroidTTSEvent && window.__onAndroidTTSEvent(" +
            JSONObject.quote(utteranceId != null ? utteranceId : "") +
            "," +
            JSONObject.quote(eventType) +
            ")";
        mainHandler.post(() -> {
            WebView webView = getWebViewSafe();
            if (webView != null) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    private void rankPtBrVoices() {
        rankedFemaleVoices.clear();
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices == null || voices.isEmpty()) return;

            final String[] topFemale = {
                "pt-br-x-afs",
                "pt-br-x-ptd",
                "pt-br-x-pte",
                "ptb-f",
                "francisca",
                "thalita",
                "vitoria",
                "camila",
                "female",
                "feminina",
                "mulher"
            };
            final String[] maleHints = {
                "pt-br-x-ptf",
                "pt-br-x-gba",
                "ptb-m",
                "antonio",
                "daniel",
                "fabio",
                "humberto",
                "male",
                "masculin"
            };

            List<ScoredVoice> candidates = new ArrayList<>();
            for (Voice v : voices) {
                if (v == null || v.getLocale() == null) continue;
                String lang = v.getLocale().toLanguageTag().toLowerCase(Locale.ROOT);
                if (!lang.startsWith("pt")) continue;

                String name = (v.getName() != null ? v.getName() : "").toLowerCase(Locale.ROOT);
                int score = lang.contains("br") ? 120 : 40;
                if (v.getQuality() >= Voice.QUALITY_HIGH) score += 160;
                else if (v.getQuality() >= Voice.QUALITY_NORMAL) score += 60;
                if (!v.isNetworkConnectionRequired()) score += 45;

                for (String kw : topFemale) {
                    if (name.contains(kw)) {
                        score += 180;
                        break;
                    }
                }
                boolean isMale = false;
                for (String kw : maleHints) {
                    if (name.contains(kw)) {
                        score -= 500;
                        isMale = true;
                        break;
                    }
                }

                candidates.add(new ScoredVoice(v, score, isMale));
            }

            List<ScoredVoice> nonMale = new ArrayList<>();
            for (ScoredVoice sv : candidates) {
                if (!sv.isMale) nonMale.add(sv);
            }
            List<ScoredVoice> finalList = nonMale.isEmpty() ? candidates : nonMale;
            Collections.sort(finalList, Comparator.comparingInt((ScoredVoice a) -> a.score).reversed());

            for (ScoredVoice sv : finalList) {
                rankedFemaleVoices.add(sv.voice);
            }
        } catch (Exception ignored) {
            // Mantém voz padrão do sistema se a listagem falhar
        }
    }

    private void applyVoiceAtIndex(int idx) {
        if (rankedFemaleVoices.isEmpty() || tts == null) return;
        selectedVoiceIdx = ((idx % rankedFemaleVoices.size()) + rankedFemaleVoices.size()) % rankedFemaleVoices.size();
        Voice chosen = rankedFemaleVoices.get(selectedVoiceIdx);
        try {
            tts.setVoice(chosen);
        } catch (Exception ignored) {
            // Fallback para voz padrão PT-BR
        }
        activeVoiceLabel = "Voz Natural PT-BR (" + (selectedVoiceIdx + 1) + "/" + rankedFemaleVoices.size() + ")";
    }

    @Override
    public void onPause() {
        if (tts != null) {
            try {
                tts.stop();
            } catch (Exception ignored) {}
        }
        super.onPause();
    }

    @Override
    public void onDestroy() {
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {}
            tts = null;
        }
        super.onDestroy();
    }

    private static class ScoredVoice {
        final Voice voice;
        final int score;
        final boolean isMale;

        ScoredVoice(Voice voice, int score, boolean isMale) {
            this.voice = voice;
            this.score = score;
            this.isMale = isMale;
        }
    }

    private class AndroidTTSBridge {

        @JavascriptInterface
        public boolean isBridgePresent() {
            return true;
        }

        @JavascriptInterface
        public boolean isAvailable() {
            return ttsReady;
        }

        @JavascriptInterface
        public int getVoiceCount() {
            return rankedFemaleVoices.size();
        }

        @JavascriptInterface
        public String cycleVoice() {
            if (rankedFemaleVoices.isEmpty()) {
                return activeVoiceLabel;
            }
            final int size = rankedFemaleVoices.size();
            final int nextIdx = (selectedVoiceIdx + 1) % size;
            selectedVoiceIdx = nextIdx;
            activeVoiceLabel = "Voz Natural PT-BR (" + (nextIdx + 1) + "/" + size + ")";
            mainHandler.post(() -> applyVoiceAtIndex(nextIdx));
            return activeVoiceLabel;
        }

        @JavascriptInterface
        public String getVoiceLabel() {
            return activeVoiceLabel;
        }

        @JavascriptInterface
        public void speak(String text, float rate, float pitch, String utteranceId) {
            if (text == null || text.trim().isEmpty()) return;
            mainHandler.post(() -> {
                if (!ttsReady || tts == null) {
                    notifyJsTTSEvent(utteranceId, "error");
                    return;
                }
                tts.setSpeechRate(Math.max(0.6f, Math.min(1.4f, rate)));
                tts.setPitch(Math.max(0.75f, Math.min(1.35f, pitch)));
                Bundle params = new Bundle();
                params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f);
                int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utteranceId);
                if (res == TextToSpeech.ERROR) {
                    notifyJsTTSEvent(utteranceId, "error");
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            mainHandler.post(() -> {
                if (tts != null) {
                    try {
                        tts.stop();
                    } catch (Exception ignored) {}
                }
            });
        }
    }
}
