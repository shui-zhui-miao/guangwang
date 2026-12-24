<script setup lang="ts">
import LegalPage from '../layouts/LegalPage.vue'

const sections = [
  { id: 'account', title: 'Who can use Ozune' },
  { id: 'sharing', title: 'Sharing secondhand style' },
  { id: 'content', title: 'Rights to your content' },
  { id: 'conduct', title: 'Community rules' },
  { id: 'safety', title: 'Reporting and blocking' },
  { id: 'styling', title: 'AI styling' },
  { id: 'diamonds', title: 'Diamonds and payments' },
  { id: 'deletion', title: 'Leaving Ozune' },
  { id: 'terms', title: 'Changes and disputes' },
]
</script>

<template>
  <LegalPage
    page="users" :sections="sections"
    summary="These terms cover your Ozune account, what you share with the community, how AI styling works and what happens when you buy or spend diamonds."
  >
    <template #account>
      <p>
        You must be at least 18 to use Ozune. By accepting these terms in the app, you agree to follow this User Agreement and the community rules in the in-app license agreement. If you disagree, please do not use the service.
      </p>
      <p>
        You can browse as a guest with limited access or use your own email address to sign in. Guest access uses a separate identifier. You may lose access to a guest account when you sign out or change devices.
      </p>
      <p>
        Only use an address you control. Never use another person’s address or access their account. Keep your device secure and <a href="#contact">contact Ozune</a> if you notice activity you don’t recognize. Our <a href="/privacy">Privacy Policy</a> explains how sign-in and account storage work.
      </p>
    </template>

    <template #sharing>
      <p>
        Ozune is a community for sharing outfits and pre-loved clothing. You can post photos or videos, follow people, like and comment on posts, and ask about an item through text or voice messages.
      </p>
      <p>
        Describe pieces honestly, including their condition and any known defects. Do not misrepresent ownership, size, brand or authenticity. Keep addresses, financial information and private conversations out of public posts.
      </p>
      <p>
        <strong>Clothing exchanges are between members.</strong> Ozune does not handle checkout, delivery, returns or buyer protection for clothing. If you arrange an exchange, agree on the details directly and take care when sharing personal information or meeting in person.
      </p>
    </template>

    <template #content>
      <p>
        You keep the rights you hold in your photos, videos, writing and recordings. Only share material you own or have permission to use. Get consent from anyone whose image or voice you submit.
      </p>
      <p>
        You give Ozune a non-exclusive, worldwide, royalty-free license to host, copy, resize, transmit and display your content as needed to run the features you choose. This includes working with service providers to deliver a message, publish a look or process a styling request you confirm.
      </p>
      <p>
        Respect other members’ work. Seeing a public post does not give you permission to reuse it in your own listings, advertising or AI requests. To report unauthorized use, send us the post link or identifying details and explain your rights in the material.
      </p>
    </template>

    <template #conduct>
      <p>
        These rules apply to profiles, posts, comments, messages and AI submissions. Ozune does not tolerate abuse or objectionable content.
      </p>
      <ul>
        <li>Never exploit, sexualize or endanger a child. Do not share pornography, non-consensual intimate images or graphic violence.</li>
        <li>Do not threaten, bully, discriminate against or harass anyone. Do not encourage violence or publish another person’s private information.</li>
        <li>Do not impersonate others, spread harmful falsehoods about current events, run scams, send unsolicited promotions or offer counterfeit or illegal goods.</li>
        <li>Do not bypass access controls, manipulate engagement or wallet balances, submit false payment records or interfere with the service.</li>
      </ul>
    </template>

    <template #safety>
      <p>
        Choose <strong>REPORT</strong> under Safety Options on a profile or post, select a reason, add any relevant details and tap <strong>SUBMIT</strong>. For help with a specific incident, <a href="#contact">email us</a> with the account or post and a brief description. A submission receipt is separate from a moderation decision.
      </p>
      <p>
        Use <strong>BLOCK</strong> to filter an account’s content from your view. Manage your list in <strong>Setting → Blacklist</strong>. Blocking does not erase previous conversations or copies another person already has.
      </p>
      <p>
        Violations can lead to content removal, feature restrictions or an account ban. If you believe we made a mistake, contact us with the affected account and the reason you want a review.
      </p>
    </template>

    <template #styling>
      <p>
        Select a photo and choose Workplace, Vacation, Sports or Party. When you confirm, the app sends the photo and occasion to Groq for written styling suggestions. Please review <a href="/privacy#styling">what Groq receives</a> before sending. You can skip this feature.
      </p>
      <p>
        <strong>A successful request costs 300 diamonds.</strong> The app checks your balance and asks you to confirm before sending. It deducts diamonds after receiving a complete suggestion. Cancelled requests, network failures and unusable replies do not incur this charge.
      </p>
      <p>
        AI suggestions can be inaccurate. Check fit, fabric and care instructions yourself. You can save a result to your account history or export the photo and advice to Photos. Opening a saved result does not cost more diamonds.
      </p>
    </template>

    <template #diamonds>
      <p>
        Diamonds are consumable credits for digital features in Ozune. Packs are one-time purchases through Apple’s in-app purchase system. They do not renew automatically. Diamonds do not expire and cannot be transferred, exchanged for cash or used to buy clothing.
      </p>
      <p>
        <strong>Check the Apple confirmation screen.</strong> The Ozune wallet lists packs in US dollars. Apple shows the price and currency that apply to your purchase before you confirm. Ozune credits the selected pack when Apple confirms the matching transaction.
      </p>
      <p>
        If your balance looks wrong, <a href="#contact">contact us</a> with the purchase date, pack and transaction reference. Do not send passwords or card details. For eligible purchases, you can <a href="https://support.apple.com/en-us/118223">request a refund through Apple</a>. Eligibility depends on the purchase and your region. Your statutory rights still apply.
      </p>
    </template>

    <template #deletion>
      <p>
        <strong>Log out</strong> ends your session on this device and keeps your account records. To remove your account records, open your profile, choose <strong>Setting → Delete account</strong> and tap <strong>DELETE</strong> to confirm.
      </p>
      <p>
        Deletion removes the records Ozune can delete for your account, including your profile, posts, sent messages, styling history and wallet. You lose access to your unused balance. Export any looks you want to keep and resolve outstanding purchase issues first. Deleting records does not request a refund from Apple.
      </p>
      <p>
        The sign-in identity and uploaded files remain outside this deletion process. Backups and copies held by other people may also remain. Our <a href="/privacy#retention">storage and deletion policy</a> explains the limits and how to request further help.
      </p>
    </template>

    <template #terms>
      <p>
        Features can change or become unavailable during maintenance or interruptions to Apple, Groq or network services. We’ll publish revised terms here with an updated date and provide notice or seek your agreement when required.
      </p>
      <p>
        Please <a href="#contact">contact Ozune</a> if you have a dispute. Subject to mandatory rights in your jurisdiction, the laws of the Hong Kong Special Administrative Region govern this agreement. Disputes arising out of or relating to it, including its existence, validity or termination, will be resolved by arbitration administered by the Hong Kong International Arbitration Centre under its arbitration rules.
      </p>
      <p>
        Nothing in these terms limits rights or remedies that applicable law does not allow you to waive. If a provision cannot be enforced, the remaining provisions continue to apply.
      </p>
    </template>
  </LegalPage>
</template>
