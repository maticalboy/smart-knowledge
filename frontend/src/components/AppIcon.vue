<script setup>
    defineProps({ name: { type: String, required: true }, size: { type: Number, default: 20 } })

    const paths = {
        brand: 'M4 5.5h5a3 3 0 0 1 3 3v12a4 4 0 0 0-3-1.5H4z M20 3.5h-5a3 3 0 0 0-3 3v14a4 4 0 0 1 3-1.5h5z M15.5 8H17 M15.5 12H17',
        stack: 'M12 3 3 8l9 5 9-5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
        plus: 'M12 5v14 M5 12h14',
        search: 'M16 16l4 4 M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
        file: 'M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z M13 3v7h7 M8 14h8 M8 17h5',
        calendar: 'M3 9h18 M7 3v4 M17 3v4 M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
        left: 'm15 18-6-6 6-6',
        right: 'm9 18 6-6-6-6',
        arrow: 'M4 12h15 m-6-6 6 6-6 6',
        back: 'M20 12H5 m6 6-6-6 6-6',
        edit: 'm14.5 5.5 4 4 M4 20l4.5-1L20 7.5a2.8 2.8 0 0 0-4-4L4.5 15z',
        trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13 M10 11v5 M14 11v5',
        user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
        exit: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5 M11 12h10 m-4-4 4 4-4 4',
        alert: 'M12 8v5 m0 4h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
        eye: 'M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
        eyeOff: 'm3 3 18 18 M9.9 9.9a3 3 0 0 0 4.2 4.2 M6.4 6.7C3.5 8.4 2 12 2 12s3.6 6 10 6c1.6 0 3-.4 4.3-1 M10 6.2c.7-.1 1.3-.2 2-.2 6.4 0 10 6 10 6a14 14 0 0 1-2.3 2.8',
        check: 'm5 12 4 4L19 6'
    }
</script>

<template>
    <svg
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path :d="paths[name]" />
    </svg>
</template>
