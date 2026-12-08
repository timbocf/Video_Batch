//api-1.0
// Batch script for videos

const the_videos = [
    {
        label: "1. Clarence Bowls a Strike",
        value: '175 frames at 24 frames per second. One continuous, locked documentary shot from beside a lane in a small-town American bowling alley. Warm overhead lamps gleam on the polished boards. The diagonal framing keeps Clarence in the foreground and the pins visible downlane. Clarence is a waist-high, upright sea star with a kind face at its center and a broad human palm at the tip of each of its five arms. His soft, speckled skin and supple joints look like photorealistic practical effects. Two league regulars in tucked-in bowling shirts watch fondly from a wooden bench. Clarence gives a black bowling ball one gentle underhand roll. It travels straight down the lane and scatters all ten pins. Authentic black-and-white 1940s 35mm archival newsreel, with fine grain and slight film jitter. Cheerful orchestral music under tinny monaural audio. An unseen male announcer speaks with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. No visible character lip-syncs to the narration. Any smiles, laughter, or mouth movements are independent of his words. No subtitles. “There goes Clarence, our Wednesday league’s best bowler, proving that a gentle touch can make quite a racket!”'
    },
    {
        label: "2. Hazel Lends an Ear",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked medium shot inside a small-town telephone exchange. A shaded desk lamp lights a wooden switchboard with brass jacks and cloth-covered cords. Hazel, the operator, wears a neat blouse and a pearl brooch. Three enormous human ears grow in a fan along her shoulders, and a long, furred tail ends in a small, deft hand. Her coworker smiles as Hazel’s tail hand lifts a dangling plug and clicks it into a brass jack. Hold on the cord hanging from the connected jack. Wholesome, dreamlike 1949 documentary footage with photorealistic organic practical effects, authentic black-and-white 35mm film grain, and slight film jitter. Cheerful orchestral music plays softly under tinny monaural audio. An unseen male announcer speaks with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. The visible characters never lip-sync to his words. Any smiles, laughter, or mouth movements are independent of the narration. No subtitles. “When the evening calls come in, Miss Hazel lends an ear to every neighbor on the party line!”"
    },
    {
        label: "3. The Three Head Special",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked medium shot in a small-town American barbershop on a Friday afternoon. Winter sunlight falls across a chrome barber chair, a porcelain sink, and glass tonic bottles. Mr. Bell sits under a striped barber cape. Three long, furred necks rise from his broad shoulders, each ending in a kindly face with a matching pompadour. The three heads sit level in a neat row. With one smooth backward stroke, the barber draws an extra-wide black comb through all three pompadours at once. Hold on the three freshly combed heads and the barber’s proud grin. Photorealistic organic practical effects, with soft fur and naturally flexible necks. Authentic black-and-white 1940s 35mm archival newsreel texture, fine grain, and slight film jitter. Cheerful orchestral music plays under tinny monaural audio. An unseen male announcer delivers the line below with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. Visible characters never lip-sync to the narration. Any laughter, singing, or mouth movement is independent of his words. No subtitles. “At Miller’s barbershop, Mr. Bell gets three heads of hair combed in one stroke. Now that’s Friday service!”"
    },
    {
        label: "4. A Star Named Mabel",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked documentary shot in a small-town American living room at dusk. Frame the top half of a Christmas tree hung with tinsel and glass ornaments, with a smiling couple in wool cardigans at the edge of the frame. Mabel floats beside the treetop. She is a cat-sized, translucent jellyfish with a ring of six bright eyes and four tiny rabbit paws tucked beneath her bell. Her body glows softly from within. In one graceful motion, she drifts onto the top branch and settles there, her glow reflected in the ornaments below. Photorealistic organic practical effects. Authentic black-and-white 1940s 35mm archival newsreel look, with fine grain and soft halos around the highlights. Cheerful orchestral music under tinny monaural audio. An unseen male announcer delivers the line below with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. Visible characters never lip-sync to the narration. Any laughter, singing, or mouth movement is independent of his words. No subtitles. “This year, the town has a new Christmas star, and she’s come all the way from Mrs. Cooper’s parlor!”"
    },
    {
        label: "5. A New Pair for Mr Finch",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked medium close-up at a neighborhood optician’s shop in 1949. Winter sunlight falls across a walnut counter and a velvet tray of wire spectacles. Mr. Finch, a patient in a tweed jacket and bow tie, has one large brown eye in the middle of his forehead and another in the center of his chin. The optician gently slips a custom pair of round spectacles onto his face, with the lenses stacked vertically. Hold as both eyes come into sharp view through the glass and Mr. Finch gives a quiet, pleased smile. Photorealistic organic practical effects with lifelike skin and soft reflections in the lenses. Authentic black-and-white 1940s 35mm archival newsreel, with fine grain and a gentle flicker. Cheerful orchestral music under tinny monaural audio. An unseen male announcer reads the following line with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. Visible characters never lip-sync to the narration. Any singing, laughter, or mouth movement is independent of his words. No subtitles. “At the corner optician’s, Mr. Finch sees the world more clearly, from the very top to the bottom!”"
    },
    {
        label: "6. Monday Pressing",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked medium-wide documentary shot in a suburban laundry room on a winter morning. Slanted sunlight falls across an enamel washbasin, a wicker basket, and a white bedsheet spread on a wooden table. Mrs. Pritchard, a friendly, waist-high wombat with a lace apron and a broad, flat tail as wide as the table, stands beside the sheet. Her neighbor watches with an affectionate smile. In one steady sweep, Mrs. Pritchard draws her velvety tail across the sheet. The wrinkles flatten directly behind it. Hold on the smooth sheet and her quiet look of satisfaction. Photorealistic organic practical effects, with textured fur and a tail that visibly bears down on the cloth. Authentic black-and-white 1940s 35mm archival newsreel, with fine grain and soft highlights. Cheerful orchestral music plays low beneath tinny monaural audio. An unseen male announcer delivers the following line with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. Visible characters never lip-sync to the narration. Any singing, laughter, or mouth movement is independent of his words. No subtitles. “Monday is washday on Maple Street, and Mrs. Pritchard’s broad velvet tail puts a handsome finish on every bedsheet!”"
    },
    {
        label: "7. The Library Kneels",
        value: "175 frames at 24 frames per second, about 7.29 seconds. One continuous, locked documentary shot from the curb of a small-town American street. Winter sunlight catches a row of brick storefronts and a parked sedan. Agnes, a tortoise as large as a delivery van, stands beside two children in wool coats. Her shell grows in broad, open spirals of polished keratin, with clothbound library books tucked upright along each curve. In one slow motion, Agnes bends all four legs and lowers her shell until the bottom row of books is level with the smaller child’s mitten. Hold on the child’s delighted smile. Photorealistic organic practical effects, with leathery skin, weight in the movement, and soft highlights along the shell. Authentic black-and-white 1940s 35mm archival newsreel with fine grain and slight film jitter. Cheerful orchestral music plays beneath the narration in a tinny monaural mix. An unseen male announcer delivers the following line with sincere enthusiasm in a 1940s Mid-Atlantic accent. His prerecorded off-screen voice-over is added in post-production, separate from the filmed subjects. Visible characters never lip-sync to his words. Any singing, laughter, or mouth movement is independent of the narration. No subtitles. “The library comes right to the curb today, and Agnes always makes sure the bottom shelf is within reach.”"
    }
];

async function generateBatch() {
    canvas.clear();
    canvas.clearMoodboard();

    let config = JSON.parse(
        JSON.stringify(pipeline.configuration)
    );

    config.model = "minimax_h3_fl2va_i4x.ckpt";

    config.width = 512
    config.height = 384

    config.batchCount = 1;
    config.batchSize = 1;

    config.seed = -1;

    config.loras = [
        {
            mode: "all",
            file: "minimax_h3_turbo_v4_step600_ema_lora_f16.ckpt",
            weight: 1.0
        }
    ]

    // =============================
    // GENERATE
    // =============================

    for (const the_video of the_videos) {
        canvas.clear();
        canvas.clearMoodboard();

        const videoPrompt = the_video.value

        console.log("Generating" + the_video.label);

        await pipeline.run({
            configuration: config,
            prompt: videoPrompt
        });

        console.log("Completed" + the_video.label);
    }
}

async function runBatch() {
    await generateBatch();
    console.log("Batch finished!");
}

runBatch();