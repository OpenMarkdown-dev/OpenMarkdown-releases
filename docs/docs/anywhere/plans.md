# Plans, storage and deleting the cloud copy

## What each plan includes

The free plan is called **Anywhere Free** in the app; the paid plan is **Anywhere+**.

| | Anywhere Free | Anywhere+ |
| --- | --- | --- |
| Synced folders | 1 | 1 |
| Storage in the cloud | 1 MB | 10 GB |
| Largest file (notes and attachments) | 1 MB | 50 MB |
| History and deleted files kept | 7 days | 90 days |

Prices are on the [Anywhere page](/anywhere).

## See what you use

The plan card at the top of **Settings** → **Anywhere** shows your plan, how much you use and the limits that come with it. The bar counts your current notes and, in a lighter shade, older versions and deleted files (the ? next to the amount splits the two): those count too, and their room comes back as they pass the history limit. The ↻ button asks the server again, for example right after you pay.

## Upgrade to Anywhere+

Press **Upgrade to Anywhere+** in Settings › Anywhere and pay in the browser. The app picks up the new plan by itself; there is nothing to restart. If you pay by card on a subscription, **Manage ↗** on the plan card opens Stripe's page where you change the card, download invoices or cancel at the end of the period.

## When the cloud copy is full

Sync pauses and says which file did not fit. Nothing is lost: changes on this device stay on it, and changes from your other devices still arrive. Make room (delete or shrink files, or wait for old versions to expire) or upgrade, then press **Try again**.

## When Anywhere+ ends

The cloud copy becomes read-only. Your notes on each device are not affected and you can keep editing them; new changes just stay on the device. Renew and sync resumes at once, with all history kept.

## Delete the cloud copy

Open **Settings** → **Anywhere**, scroll to the bottom and press **Delete…** next to **Delete the cloud copy**. The dialog says exactly what happens; type the folder's name to confirm.

*(Screenshot: The dialog Delete the cloud copy of “Notes”?: in the cloud all notes, history and attachments of this folder are deleted; this device not affected; other devices stop syncing, local files not affected; cannot be undone)*

- **In the cloud:** every note, version and attachment of the folder is deleted.
- **This device and your other devices:** the files stay exactly as they are. Other devices stop syncing and say why.
- **Undo:** none. Our host can keep a recoverable copy of its database for up to 30 days; see [Privacy](/docs/concepts/privacy/#deleting-the-cloud-copy).

To sync again later, press **Link again…**: the folder is uploaded as a new cloud copy.

Signing out is different: it only stops this device from syncing, and leaves the cloud copy in place.
