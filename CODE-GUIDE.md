# Udhav Khera website source

Yeh website ka current source export hai, latest thumbnail changes ke saath.

## Run karna

Bun install hone ke baad folder mein:

```sh
bun install
bun run dev
```

Terminal mein dikhaya gaya local address kholo.

## Main files

- `src/routes/index.tsx`: home page aur navigation
- `src/components/ThumbnailVariantsSection.tsx`: automatic thumbnails aur individual Pause/Play
- `src/components/thumbnail-variants-data.ts`: numbered thumbnail sets
- `src/components/WorkSection.tsx`: fixed category covers aur galleries
- `src/components/gallery-data.ts`: gallery image links
- `src/components/ResultsSection.tsx` aur `results-data.ts`: YouTube results
- `src/styles.css`: website styling

## Images

Local profile images included hain. Gallery aur result images original external URLs se load hoti hain; unke liye internet chahiye. Yeh export offline image backup nahi hai.

Dependencies, generated build output, private secrets aur Git history include nahi hain. Project ki existing configuration unchanged hai; export ko alag machine par install/run karke check nahi kiya gaya.
