#!/bin/bash
pnpm dlx concurrently -n "dev-models,dev-ui,dev-server" \
    -c "yellow,blue,green" \
    "pnpm --filter=@mlpassos/models --stream run dev" \
    "pnpm --filter=@mlpassos/ui --stream run dev" \
    "pnpm --filter=@mlpassos/server --stream run dev"
