<script setup lang="ts">
import LegalPage from '../layouts/LegalPage.vue'

const sections = [
  { id: 'account', title: 'Accounts and profiles' },
  { id: 'sharing', title: 'Posts and interactions' },
  { id: 'messages', title: 'Messages and safety' },
  { id: 'styling', title: 'AI styling with Groq' },
  { id: 'purchases', title: 'Diamonds and purchases' },
  { id: 'device', title: 'Your device and our services' },
  { id: 'retention', title: 'Storage and deletion' },
  { id: 'choices', title: 'Your choices and rights' },
  { id: 'updates', title: 'Age, updates and contact' },
]
</script>

<template>
  <LegalPage
    page="privacy" :sections="sections"
    summary="Learn what you share, who can see it and how to manage your information in the Ozune iPhone app and on this website."
  >
    <template #account>
      <p>
        <strong>Guest access.</strong> When you browse as a guest, Ozune creates a separate account with a random identifier. You don’t need to provide an email address for this.
      </p>
      <p>
        <strong>Email access.</strong> We use your email address to find or create your account, restore your session and sync your records. The app treats uppercase and lowercase letters alike. Email sign-in currently lacks a separate ownership check. This puts your account at risk if someone else uses your address.
      </p>
      <p>
        <strong>What others can see.</strong> Your profile can show your display name, avatar, gender selection, region if present and guest status. Your email address, agreement choices, any date of birth on file and diamond balance stay off your public profile.
      </p>
    </template>

    <template #sharing>
      <p>
        When you post an outfit or a piece of clothing, we store the title, description, post type, photos or videos, and a link to your profile. Other Ozune users can see your posts, comments, likes and follows.
      </p>
      <p>
        Public photos and videos are uploaded to file storage and served through long-lived links. Anyone with a public file link may be able to open or copy it outside the app. Check the background of your photos for addresses, documents and other people before posting.
      </p>
    </template>

    <template #messages>
      <p>
        <strong>Text and voice.</strong> We store conversations, sender and recipient identifiers, messages, voice recordings and read positions so you can continue a conversation on your account. The app encrypts message text, timestamps, attachment links and voice recordings before upload.
      </p>
      <p>
        Ozune stores key material with account records so messages can be read after signing in again. Other accounts may be able to access participant identifiers and encrypted message records. Avoid sending sensitive documents, payment details or anything that depends on confidential delivery.
      </p>
      <p>
        <strong>Blocks and reports.</strong> We use a private list of blocked account IDs to filter what you see. When you report an account, Ozune stores its ID, the reason and any details you enter in a private record. The app requests a submission receipt separately. A receipt does not mean a person has reviewed the report.
      </p>
    </template>

    <template #styling>
      <p>
        <strong>Sending a photo is optional.</strong> Choose a photo and an occasion, then review the confirmation screen. If you confirm, Ozune sends a resized JPEG with the original file metadata removed, along with a prompt describing the occasion, directly to Groq, our third-party AI provider. Groq processes them to return written outfit suggestions.
      </p>
      <p>
        People and places visible in the photo remain visible to Groq. You can cancel before sending and still use other parts of Ozune. By default, Groq does not retain the content of these requests. It may temporarily log inputs and replies to investigate reliability issues or abuse. See <a href="https://console.groq.com/docs/your-data">Groq’s data handling information</a>.
      </p>
      <p>
        <strong>Saving your result.</strong> If you tap SAVE, Ozune adds the occasion, advice, time and a link to an encrypted copy of the image to your account history. Opening saved advice does not send it to Groq again. EXPORT creates an image in Apple Photos. Removing a history entry does not remove an exported copy.
      </p>
    </template>

    <template #purchases>
      <p>
        Apple processes payment for diamond packs through in-app purchases. Ozune receives transaction information and stores the product ID, amount, transaction ID, order status, wallet balance and credit or spending records to apply purchases and prevent duplicate credits.
      </p>
      <p>
        The app does not ask for your card number or Apple Account password. Apple handles your payment information under <a href="https://www.apple.com/legal/privacy/">Apple’s Privacy Policy</a>. Our <a href="/users#diamonds">purchase terms</a> explain prices, spending and refund requests.
      </p>
    </template>

    <template #device>
      <ul>
        <li><strong>Photos and microphone.</strong> You choose media for your profile, posts and styling requests. The app asks for microphone access for voice messages and permission to add exported results to Photos. You can manage these permissions in iOS Settings.</li>
        <li><strong>On your iPhone.</strong> Ozune uses Keychain to remember the sign-in identifier, saves agreement choices and session information on your device, and may keep cached images, drafts and temporary recordings. The session token stays in memory.</li>
        <li><strong>Previous versions.</strong> If you choose Import previous device data, Ozune uploads matching content and attachments to your account. Imported public posts can appear in the community. Older conversations go into a private archive. Ozune does not resend them to your contacts.</li>
      </ul>
      <p>
        Ozune uses providers for hosting, file storage and network delivery. Our app requests account updates, media and wallet offers. At startup the app also sends two fixed status values to a separate Ozune service. This website can read a saved display preference. Our hosting and network providers can receive your IP address, request time and technical details needed to deliver these services.
      </p>
      <p>
        Providers may process information outside your country. If you email us, we use your address, message and attachments to respond. We may also disclose information when required by law.
      </p>
    </template>

    <template #retention>
      <p>
        We keep account records on our servers so they remain available between sessions and devices. They generally remain until you remove them or delete the account. Uploaded files and backup copies may persist longer. Signing out clears the active session. Uninstalling Ozune does not delete cloud records.
      </p>
      <p>
        <strong>To delete your account,</strong> open your profile, choose <strong>Setting → Delete account</strong> and confirm with <strong>DELETE</strong>. The app removes records it controls for your account, including your profile, posts, comments, sent messages, reports, saved looks and wallet records, then signs you out. If the process fails, retry or <a href="#contact">contact us</a>.
      </p>
      <p>
        <strong>What can remain.</strong> The current deletion process does not remove the underlying sign-in identity or uploaded files from storage. Public media links may still work. Other people’s messages, copies they saved, device backups, exported photos and Apple’s purchase records may also remain. Contact us about a remaining file or identifier. Include a link if you have one.
      </p>
    </template>

    <template #choices>
      <p>
        You can change your name or avatar in your profile, manage blocked accounts under <strong>Setting → Blacklist</strong> and delete individual saved looks from your AI history. To stop future AI transfers, decline the confirmation for any new request.
      </p>
      <p>
        Depending on where you live, you may have rights to access, correct, obtain a copy of or delete your information, restrict or object to processing, withdraw consent or complain to a data protection authority. To make a request, <a href="#contact">email Ozune</a> with your account identifier and what you want us to do. We may need to confirm your identity before acting.
      </p>
    </template>

    <template #updates>
      <p>
        Ozune is for people aged 18 and over. If you believe someone under 18 has provided personal information, please <a href="#contact">let us know</a> so we can investigate and take steps to remove it.
      </p>
      <p>
        We’ll post changes here with a new revision date and provide additional notice or request permission where required. Read the <a href="/users">User Agreement</a> for the rules that apply to your account and content.
      </p>
    </template>
  </LegalPage>
</template>
