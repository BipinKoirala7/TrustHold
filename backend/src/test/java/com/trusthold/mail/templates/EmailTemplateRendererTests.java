package com.trusthold.mail.templates;

import org.junit.jupiter.api.Test;

import java.io.FileNotFoundException;
import java.io.UncheckedIOException;
import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class EmailTemplateRendererTest {
  private final EmailTemplateRenderer renderer = new EmailTemplateRenderer();

  @Test
  void replacesPlaceholderWithValue() {
    String html = renderer.render("test-single", Map.of("name", "Bipin"));

    assertThat(html).isEqualTo("<p>Hello Bipin</p>");
  }

  @Test
  void replacesRepeatedPlaceholdersAndAllowsSpacesInsideBraces() {
    String html = renderer.render("test-multiple", Map.of("title", "Deposit", "name", "Sita"));

    assertThat(html).isEqualTo("<h1>Deposit</h1><p>Sita, Sita</p>");
  }

  @Test
  void escapesHtmlInValues() {
    String html = renderer.render("test-single", Map.of("name", "<a href=\"x\">Tom & Jerry's</a>"));

    assertThat(html).isEqualTo("<p>Hello &lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;</p>");
  }

  @Test
  void keepsDollarSignsAndBackslashesLiteral() {
    String html = renderer.render("test-single", Map.of("name", "$1 \\ ${x}"));

    assertThat(html).isEqualTo("<p>Hello $1 \\ ${x}</p>");
  }

  @Test
  void doesNotExpandPlaceholdersFoundInsideValues() {
    String html = renderer.render("test-single", Map.of("name", "{{secret}}", "secret", "leaked"));

    assertThat(html).isEqualTo("<p>Hello {{secret}}</p>");
  }

  @Test
  void ignoresUnusedValues() {
    String html = renderer.render("test-single", Map.of("name", "Bipin", "unused", "value"));

    assertThat(html).isEqualTo("<p>Hello Bipin</p>");
  }

  @Test
  void returnsTemplateWithoutPlaceholdersUnchangedAndReadsItAsUtf8() {
    String html = renderer.render("test-static", Map.of());

    assertThat(html).isEqualTo("<p>जम्मा रकम: no placeholders</p>");
  }

  @Test
  void usesNewValuesOnEachRender() {
    renderer.render("test-single", Map.of("name", "First"));

    String html = renderer.render("test-single", Map.of("name", "Second"));

    assertThat(html).isEqualTo("<p>Hello Second</p>");
  }

  @Test
  void throwsWhenPlaceholderHasNoValue() {
    assertThatThrownBy(() -> renderer.render("test-single", Map.of()))
        .isInstanceOf(IllegalArgumentException.class)
        .hasMessage("Missing value for email placeholder: name");
  }

  @Test
  void throwsWhenValueIsNull() {
    Map<String, String> values = new HashMap<>();
    values.put("name", null);

    assertThatThrownBy(() -> renderer.render("test-single", values))
        .isInstanceOf(IllegalArgumentException.class)
        .hasMessage("Missing value for email placeholder: name");
  }

  @Test
  void throwsWhenTemplateDoesNotExist() {
    assertThatThrownBy(() -> renderer.render("does-not-exist", Map.of()))
        .isInstanceOf(UncheckedIOException.class)
        .hasMessage("Could not load email template: does-not-exist")
        .hasCauseInstanceOf(FileNotFoundException.class);
  }
}