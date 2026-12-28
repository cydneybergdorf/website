
	// TEXTURES //
	let gearHudTexture = null;
	let healthIconTexture = null;

	// DIMENSIONS //
	const GEAR_HUD_FRAME_WIDTH = 416.0;
	const GEAR_HUD_FRAME_HEIGHT = 160.0;
	const GEAR_HUD_DRAW_WIDTH = 208.0;
	const GEAR_HUD_DRAW_HEIGHT = 80.0;

	function InitializeHUD(renderer){ gearHudTexture=LoadTexture(renderer,"Assets/gear_collection_meter.bmp"); healthIconTexture=LoadTexture(renderer,"Assets/TG_health_icon.bmp"); return true; }
function RenderHUD(renderer, gearsCollected, playerHealth, isPaused)
	{
		// GEAR METER //
		let hudFrame = clamp(gearsCollected, 0, 5);
		let hudSrcRect = {x:hudFrame * GEAR_HUD_FRAME_WIDTH,y:0.0,w:GEAR_HUD_FRAME_WIDTH,h:GEAR_HUD_FRAME_HEIGHT};
		let hudDstRect = {x:20.0,y:20.0,w:GEAR_HUD_DRAW_WIDTH,h:GEAR_HUD_DRAW_HEIGHT};
		SDL_RenderTexture(renderer, gearHudTexture, hudSrcRect, hudDstRect);

		// HEALTH ICONS //
		const ICON_SIZE = 44.0;
		const ICON_SPACING = 10.0;
		const HUD_MARGIN = 20.0;

		for (let i = 0; i < 3; ++i)
		{
			let iconX = (WINDOW_WIDTH) - HUD_MARGIN - ((3 - i) * ICON_SIZE) - ((2 - i) * ICON_SPACING);
			let iconRect = {x:iconX,y:HUD_MARGIN,w:ICON_SIZE,h:ICON_SIZE};

			if (healthIconTexture != null)
			{
				if (i < playerHealth)
				{
					SDL_SetTextureColorMod(healthIconTexture, 255, 255, 255);
					SDL_SetTextureAlphaMod(healthIconTexture, 255);
				}
				else
				{
					SDL_SetTextureColorMod(healthIconTexture, 80, 80, 90);
					SDL_SetTextureAlphaMod(healthIconTexture, 110);
				}
				SDL_RenderTexture(renderer, healthIconTexture, null, iconRect);
			}
		}
	}
