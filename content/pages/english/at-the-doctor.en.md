---
{
  "title": "At the doctor's and the pharmacy",
  "summary": "Making an appointment, checking in, talking to the doctor, and making sure how to take the medicine"
}
---
## Why bother?

You have been coughing for a week, and you tell a colleague, *I want to go to the hospital*. They look alarmed. "Are you okay? Should I call someone?"

In English a **hospital** is the big place with beds and an emergency room. For a cough you go to **the doctor**. In Korean one word covers both (병원), which is where the mix-up starts. From the front desk to the pharmacy, each stop has its own few lines. Once you know the order, you can follow along.

## Names first

- **the doctor's / clinic**: the place for everyday illness. For something urgent that is not an emergency, the US also has *urgent care*.
- **appointment**: a set time with a doctor. A restaurant has *reservations*.
- **prescription**: the doctor's written order for medicine (처방전).
- **over the counter (OTC)**: medicine you can buy without a prescription.
- **side effect**: something a medicine does that you do not want.
- **tablet / pill**: solid medicine you swallow.

## Step by step

Harin, a made-up person, goes to the doctor with a cough. We follow from the front desk to the pharmacy.

::: sketch
```json
{"kind": "frames", "caption": "Harin sees a doctor: from the front desk to the pharmacy", "width": 480, "height": 244, "frames": [{"title": "checking in", "note": "The name on a booking comes after **under**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Hi, I have an appointment at two.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It's under Harin Seo.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Please have a seat.” Finds the name.", "tone": "ink", "size": 17}], "guess": {"ask": "The doctor asks, \"What brings you in today?\" Which answer fits?", "choices": ["I came by bus.", "I've had a cough.", "I want hospital."], "answer": ["I've had a cough."]}}, {"title": "the problem", "note": "This answers \"What brings you in today?\" It is still going on, so **I've had**.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I've had a cough for about a week.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Notes the time and listens to the chest.", "tone": "ink", "size": 17}]}, {"title": "allergy and medicine", "note": "Say **allergic to** even if nobody asks.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'm allergic to penicillin.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "I'm not on any medication.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Chooses a different kind of medicine.", "tone": "ink", "size": 17}]}, {"title": "in plain words", "note": "When the words get hard, **simply** is enough to ask again.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you explain that simply?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“It's a mild infection.” Says it simply.", "tone": "ink", "size": 17}], "guess": {"ask": "Now the pharmacy. \"I'd like to ...\"", "choices": ["fill this prescription", "cook this medicine", "full my paper"], "answer": ["fill this prescription"]}}, {"title": "the prescription", "note": "At a pharmacy you **fill** a prescription.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'd like to fill this prescription.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“It'll be about ten minutes.”", "tone": "ink", "size": 17}], "guess": {"ask": "The pharmacist explained it quickly. How can Harin check?", "choices": ["Okay, okay, bye.", "I eat it many?", "So, twice a day?"], "answer": ["So, twice a day?"]}}, {"title": "saying it back", "note": "**Repeat the numbers**, and a mistake is caught on the spot.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "doctor", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "pharmacy", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "So, one tablet, twice a day,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with food?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the other person does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Exactly.” Writes it on the bag, too.", "tone": "ink", "size": 17}]}]}
```
:::

The shortest lines mattered most: **the allergy** and **how to take it**. If you missed either one, ask again, as often as you need.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **appointment** (예약) | uh-**POYNT**-muhnt [əˈpɔɪntmənt] | I'd like to make an appointment. |
| **insurance** (보험) | in-**SHOOR**-uhns [ˌɪnˈʃʊrəns] | Do you take my insurance? |
| **prescription** (처방전) | pruh-**SKRIP**-shuhn [prəˈskrɪpʃən] | I need to fill a prescription. |
| **pharmacy** (약국) | **FAR**-muh-see [ˈfɑrməsi] | Where's the nearest pharmacy? |
| **allergy** (알레르기) | **AL**-er-jee [ˈælərdʒi] | Do you have any allergies? |
| **medicine** (약) | **MED**-uh-suhn [ˈmɛdəsən] | Take this medicine after meals. |
| **painkiller** (진통제) | **PAYN**-ki-ler [ˈpeɪnˌkɪlər] | Can I take a painkiller? |
| **twice a day** (하루 두 번) | **TWY**-suh-**DAY** | Take it twice a day. |

## Lines to choose from

### Booking and checking in

| You want to say | Say this | How it feels |
|---|---|---|
| Booking (진료 예약하고 싶어요) | I'd like to make an appointment. | The first line on the phone |
| Today? (오늘 볼 수 있을까요?) | Is there anything available today? | Asks about free slots |
| No booking (예약 안 했는데 되나요?) | Do you take walk-ins? | A *walk-in* comes without an appointment |
| I'm here (2시에 예약했어요) | I have an appointment at two. | Then the name: "It's under Harin Seo." |
| Insurance (이 보험 받으세요?) | Do you take this insurance? | Show the card |
| Cost (비용이 얼마나 나올까요?) | How much will this cost? | Perfectly normal to ask first in the US |
| An interpreter (한국어 통역이 있나요?) | Do you have a Korean interpreter? | Larger hospitals may have one by phone |

### With the doctor

| You want to say | Say this | How it feels |
|---|---|---|
| A week of coughing (일주일째 기침이 나요) | I've had a cough for about a week. | *I've had*, because it is still going on |
| An allergy (페니실린 알레르기가 있어요) | I'm allergic to penicillin. | Say it even if nobody asks |
| Other medicine (먹고 있는 약이 있어요) | I'm taking medication for blood pressure. | If none: "I'm not on any medication." |
| Worried (심각한 건가요?) | Is it serious? | Just ask |
| Plain words (쉬운 말로 설명해 주시겠어요?) | Could you explain that in simple terms? | Doctors are glad you asked |

### At the pharmacy

| You want to say | Say this | How it feels |
|---|---|---|
| My prescription (처방약 지어 주세요) | I'd like to fill this prescription. | You *fill* a prescription |
| For a headache (두통약 있어요?) | Do you have anything for a headache? | Put the problem after *for* |
| How often? (얼마나 자주 먹어요?) | How often should I take it? | Times per day |
| With a meal? (밥 먹고 먹나요?) | Should I take it with food? | The opposite is *on an empty stomach* |
| Sleepy? (졸린 약인가요?) | Will it make me sleepy? | Always ask if you are going to drive |

Know what the pharmacist will say, too. "Take one tablet twice a day" is one in the morning and one later. "Every six hours" goes by the clock. "As needed" means only when it hurts.

## How people really do it

- **"What brings you in today?" means "What's the problem?"** It is not about how you got there. Start with the one thing that bothers you most.
- **They say it back.** "So, one tablet, twice a day, with food?" Native speakers do this with medicine too. US health agencies also suggest writing your questions down before you go.
- **One more question before leaving.** "What should I do if it doesn't get better?" Now you know when to come back.

## Where it breaks

- **You *take* medicine. You do not *eat* it.** "Take this medicine twice a day." It works for liquids as well.
- **You may hear *shot*, not *injection*.** "You'll need a shot."
- **Not *I caught a cold for a week*.** Catching it takes a moment. What lasts is "I've **had** a cold for a week".
- **Two names can be one medicine.** The painkiller called *acetaminophen* in the US is *paracetamol* in Britain. To avoid taking it twice, ask the pharmacist: "Is this the same as acetaminophen?"

::: edge
An emergency room is the *ER*, and in Britain *A&E*. If a life is in danger, call 911 in the US or 999 in Britain. In Britain there is also 111, for when it is urgent and you are not sure. This page is only about the words. Which medicine to take is for a doctor or a pharmacist to decide.
:::

## Check yourself

Cover the English, look only at the situation, and say your line out loud.

::: check
You have an appointment at two, and you are at the front desk.

Hi, I have an appointment at two. It's under Harin Seo. Put your own name there.
:::

::: check
"What brings you in today?" You have had a fever for three days.

I've had a fever for three days. *I've had*, because it has not stopped.
:::

::: check
The pharmacist spoke fast, and you missed how many times a day.

Sorry, how often should I take it? Then check: So, twice a day?
:::

::: check
Without looking: one line at each stop. Check-in, symptom, allergy, how to take it.

I have an appointment at two. → I've had a cough for about a week. → I'm allergic to penicillin. → How often should I take it? With no allergies: I don't have any allergies.
:::
