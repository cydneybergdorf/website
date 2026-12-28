
	// MAP DATA //
	let sceneColumns = [ 0, 0 ];
	let sceneRows = [ 0, 0 ];
	let sceneWidths = [ 0.0, 0.0 ];
	let sceneMaps = Array(2).fill(null);

	// TEXTURES //
	let bgNightTexture = null;
	let bgDayTexture = null;
	let starsTexture = null;
	let groundTexture = null;
	let seaweedNightTexture = null;
	let seaweedDayTexture = null;
	let manOWarTexture = null;
	let bushTexture = null;
	let treeNightTexture = null;
	let treeDay1Texture = null;
	let treeDay2Texture = null;
	let portalLeftTexture = null;
	let portalRightTexture = null;

	// CLOUDS //
	const CLOUD_TEXTURE_COUNT = 6;
	const CLOUD_COUNT = 7;
	const MIN_CLOUD_SPEED = 14.0;
	const MAX_CLOUD_SPEED = 36.0;

	

	let cloudTextures = Array(CLOUD_TEXTURE_COUNT).fill(null);
	let clouds = Array.from({length:CLOUD_COUNT},()=>newCloud());

	// MAN O WAR //
	const MAN_O_WAR_COUNT = 5;
	const MAN_O_WAR_DRAW_W = 168.0;
	const MAN_O_WAR_DRAW_H = 256.0;
	const MIN_MOW_SPEED = 8.0;
	const MAX_MOW_SPEED = 18.0;

	

	let manOWars = Array.from({length:MAN_O_WAR_COUNT},()=>newDriftingManOWar());

	// PARALLAX //
	const GIANT_NAUTILUS_TEXTURE_COUNT = 5;
	const GIANT_NAUTILUS_COUNT = 5;
	const PARALLAX_BACK = 0.22;
	const PARALLAX_FRONT = 0.42;
	const GIANT_NAUTILUS_BACK_W = 460.0;
	const GIANT_NAUTILUS_BACK_H = 568.0;
	const GIANT_NAUTILUS_FRONT_W = 380.0;
	const GIANT_NAUTILUS_FRONT_H = 470.0;

	

	let giantNautilusNightTextures = Array(GIANT_NAUTILUS_TEXTURE_COUNT).fill(null);
	let giantNautilusDayTextures = Array(GIANT_NAUTILUS_TEXTURE_COUNT).fill(null);
	let giantNautilusBack = Array.from({length:GIANT_NAUTILUS_COUNT},()=>newParallaxProp());
	let giantNautilusFront = Array.from({length:GIANT_NAUTILUS_COUNT},()=>newParallaxProp());

	// GRASS //
	const NUDI_TEXTURE_COUNT = 3;
	const NUDI_DRAW_W = 54.0;
	const NUDI_DRAW_H = 63.0;

	

	let nudiNightTextures = Array(NUDI_TEXTURE_COUNT).fill(null);
	let nudiDayTextures = Array(NUDI_TEXTURE_COUNT).fill(null);
	let nudiBack = Array.from({length:2},()=>[]);
	let nudiFront = Array.from({length:2},()=>[]);

	// SEAWEED //
	const SEAWEED_S1_COUNT = 3;
	const SEAWEED_S2_COUNT = 6;
	const SEAWEED_DRAW_W = 168.0;
	const SEAWEED_DRAW_H = 270.0;
	let seaweedsScene1 = Array.from({length:SEAWEED_S1_COUNT},()=>newSwayProp());
	let seaweedsScene2 = Array.from({length:SEAWEED_S2_COUNT},()=>newSwayProp());

	// SOLID PROPS //
	

	const solidProps = [{scene:0,x:1580.0,hitboxW:52.0,hitboxH:56.0,drawW:84.0,drawH:70.0,standableTop:true,blockSides:true,type:0},{scene:1,x:260.0,hitboxW:72.0,hitboxH:64.0,drawW:100.0,drawH:88.0,standableTop:true,blockSides:true,type:1},{scene:1,x:450.0,hitboxW:72.0,hitboxH:64.0,drawW:100.0,drawH:88.0,standableTop:true,blockSides:true,type:1},{scene:1,x:1360.0,hitboxW:72.0,hitboxH:64.0,drawW:100.0,drawH:88.0,standableTop:true,blockSides:true,type:1},{scene:1,x:1510.0,hitboxW:72.0,hitboxH:64.0,drawW:100.0,drawH:88.0,standableTop:true,blockSides:true,type:1}];

	const DAY_TREE2_X = 1660.0;
	const DAY_TREE2_DRAW_W = 240.0;
	const DAY_TREE2_DRAW_H = 405.0;

	// PORTALS //
	let portalAnimTimer = 0.0;
	let portalCurrentFrame = 0;
	const PORTAL_FRAME_W = 272.0;
	const PORTAL_FRAME_H = 384.0;
	const PORTAL_DRAW_W = 110.0;
	const PORTAL_DRAW_H = 155.0;
	const PORTAL_FRAME_DURATION = 0.28;
function GetSceneWidth(scene)
	{
		return sceneWidths[scene];
	}
function InitializeWorld(renderer)
	{
		// LOAD BACKGROUNDS //
		bgNightTexture = LoadTexture(renderer, "Assets/background_night_plain.bmp");
		bgDayTexture = LoadTexture(renderer, "Assets/background_day.bmp");
		starsTexture = LoadTexture(renderer, "Assets/night_glow_stars.bmp");
		groundTexture = LoadTexture(renderer, "Assets/ground_tile.bmp");
		if (bgNightTexture == null || bgDayTexture == null || starsTexture == null || groundTexture == null)
		{
			return false;
		}

		// LOAD CLOUDS //
		let cloudFiles = [
			"Assets/cloud_01.bmp", "Assets/cloud_02.bmp", "Assets/cloud_03.bmp",
			"Assets/cloud_04.bmp", "Assets/cloud_05.bmp", "Assets/cloud_06.bmp"
		];

		for (let i = 0; i < CLOUD_TEXTURE_COUNT; ++i)
		{
			cloudTextures[i] = LoadTexture(renderer, cloudFiles[i]);
			if (cloudTextures[i] == null) return false;
		}

		for (let i = 0; i < CLOUD_COUNT; ++i)
		{
			let texIndex = SDL_rand(CLOUD_TEXTURE_COUNT);
			let texW = 0.0;
			let texH = 0.0;
			texW=cloudTextures[texIndex].image.width; texH=cloudTextures[texIndex].image.height;

			let scale = 0.35 + (Math.random() * 0.45);
			clouds[i].textureIndex = texIndex;
			clouds[i].rect.w = texW * scale;
			clouds[i].rect.h = texH * scale;
			clouds[i].rect.x = Math.random() * (WINDOW_WIDTH);
			clouds[i].rect.y = 15.0 + (Math.random() * 210.0);
			clouds[i].speed = MIN_CLOUD_SPEED + Math.random() * (MAX_CLOUD_SPEED - MIN_CLOUD_SPEED);
		}

		// LOAD PARALLAX //
		let nautilusNightFiles = [
			"Assets/giant_nautilus_night_01.bmp", "Assets/giant_nautilus_night_02.bmp",
			"Assets/giant_nautilus_night_03.bmp", "Assets/giant_nautilus_night_04.bmp",
			"Assets/giant_nautilus_night_05.bmp"
		];
		let nautilusDayFiles = [
			"Assets/giant_nautilus_day_01.bmp", "Assets/giant_nautilus_day_02.bmp",
			"Assets/giant_nautilus_day_03.bmp", "Assets/giant_nautilus_day_04.bmp",
			"Assets/giant_nautilus_day_05.bmp"
		];

		for (let i = 0; i < GIANT_NAUTILUS_TEXTURE_COUNT; ++i)
		{
			giantNautilusNightTextures[i] = LoadTexture(renderer, nautilusNightFiles[i]);
			giantNautilusDayTextures[i] = LoadTexture(renderer, nautilusDayFiles[i]);
			if (giantNautilusNightTextures[i] == null || giantNautilusDayTextures[i] == null) return false;
		}

		for (let i = 0; i < GIANT_NAUTILUS_COUNT; ++i)
		{
			giantNautilusBack[i].worldX = -60.0 + (i * 340.0) + (Math.random() * 60.0);
			giantNautilusBack[i].textureIndex = (i * 2) % GIANT_NAUTILUS_TEXTURE_COUNT;
			giantNautilusFront[i].worldX = 110.0 + (i * 390.0) + (Math.random() * 70.0);
			giantNautilusFront[i].textureIndex = (i + 1) % GIANT_NAUTILUS_TEXTURE_COUNT;
		}

		// LOAD GRASS //
		let nudiNightFiles = [
			"Assets/nudibranch_night_01.bmp", "Assets/nudibranch_night_02.bmp", "Assets/nudibranch_night_03.bmp"
		];
		let nudiDayFiles = [
			"Assets/nudibranch_01.bmp", "Assets/nudibranch_02.bmp", "Assets/nudibranch_03.bmp"
		];

		for (let i = 0; i < NUDI_TEXTURE_COUNT; ++i)
		{
			nudiNightTextures[i] = LoadTexture(renderer, nudiNightFiles[i]);
			nudiDayTextures[i] = LoadTexture(renderer, nudiDayFiles[i]);
			if (nudiNightTextures[i] == null || nudiDayTextures[i] == null) return false;
		}

		// BUILD GRASS //
		for (let s = 0; s < 2; ++s)
		{
			nudiBack[s].length=0;
			nudiFront[s].length=0;

			for (let row = 0; row < sceneRows[s]; ++row)
			{
				for (let col = 0; col < sceneColumns[s]; ++col)
				{
					if (sceneMaps[s][row * sceneColumns[s] + col] != '#') continue;
					if (row > 0 && sceneMaps[s][(row - 1) * sceneColumns[s] + col] == '#') continue;

					let tileX = col * TILE_SIZE;
					let tileY = row * TILE_SIZE;

					for (let tuft = 0; tuft < 2; ++tuft)
					{
						nudiBack[s].push({worldX:tileX + (tuft * 24.0) - 15.0,worldY:tileY,textureIndex:SDL_rand(NUDI_TEXTURE_COUNT),swayTimer:0.0,swayDirection:1.0});
						nudiFront[s].push({worldX:tileX + (tuft * 12.0) - 9.0,worldY:tileY,textureIndex:SDL_rand(NUDI_TEXTURE_COUNT),swayTimer:0.0,swayDirection:1.0});
					}
				}
			}
		}

		// LOAD PROPS //
		seaweedNightTexture = LoadTexture(renderer, "Assets/seaweed_night.bmp");
		seaweedDayTexture = LoadTexture(renderer, "Assets/seaweed_day.bmp");
		manOWarTexture = LoadTexture(renderer, "Assets/man_o_war_floating.bmp");
		bushTexture = LoadTexture(renderer, "Assets/man_o_war_bush.bmp");
		treeNightTexture = LoadTexture(renderer, "Assets/nautilus_tree_night.bmp");
		treeDay1Texture = LoadTexture(renderer, "Assets/nautilus_tree_day_01.bmp");
		treeDay2Texture = LoadTexture(renderer, "Assets/nautilus_tree_day_02.bmp");
		portalLeftTexture = LoadTexture(renderer, "Assets/portal_left.bmp");
		portalRightTexture = LoadTexture(renderer, "Assets/portal_right.bmp");

		if (seaweedNightTexture == null || seaweedDayTexture == null ||
			manOWarTexture == null || bushTexture == null ||
			treeNightTexture == null || treeDay1Texture == null || treeDay2Texture == null ||
			portalLeftTexture == null || portalRightTexture == null)
		{
			return false;
		}

		// PLACE SEAWEED //
		seaweedsScene1[0].worldX = -40.0;
		seaweedsScene1[1].worldX = -5.0;
		seaweedsScene1[2].worldX = 1780.0;

		seaweedsScene2[0].worldX = -45.0;
		seaweedsScene2[1].worldX = -15.0;
		seaweedsScene2[2].worldX = 15.0;
		seaweedsScene2[3].worldX = 1940.0;
		seaweedsScene2[4].worldX = 1985.0;
		seaweedsScene2[5].worldX = 2030.0;

		// PLACE MAN O WAR //
		for (let i = 0; i < MAN_O_WAR_COUNT; ++i)
		{
			manOWars[i].x = 120.0 + (i * 220.0) + (Math.random() * 50.0);
			manOWars[i].baseY = 85.0 + (Math.random() * 90.0);
			manOWars[i].speed = MIN_MOW_SPEED + Math.random() * (MAX_MOW_SPEED - MIN_MOW_SPEED);
			manOWars[i].phase = Math.random() * 6.28;
		}

		return true;
	}
function ResolveHorizontalWorldCollision(scene, position, previousX)
	{
		let cols = sceneColumns[scene];
		let rows = sceneRows[scene];
		let map = sceneMaps[scene];

		// TILE COLLISION //
		for (let row = 0; row < rows; ++row)
		{
			for (let col = 0; col < cols; ++col)
			{
				if (map[row * cols + col] != '#') continue;

				let tileLeft = col * TILE_SIZE;
				let tileTop = row * TILE_SIZE;
				let tileRight = tileLeft + TILE_SIZE;
				let tileBottom = tileTop + TILE_SIZE;

				let overlapsVertically = (position.y + PLAYER_HEIGHT > tileTop + 0.1) && (position.y < tileBottom - 0.1);
				let overlapsHorizontally = (position.x + PLAYER_WIDTH > tileLeft) && (position.x < tileRight);

				if (overlapsVertically && overlapsHorizontally)
				{
					if (previousX + PLAYER_WIDTH <= tileLeft) position.x = tileLeft - PLAYER_WIDTH;
					else if (previousX >= tileRight) position.x = tileRight;
				}
			}
		}

		// PROP COLLISION //
		for (const prop of solidProps)
		{
			if (prop.scene != scene || !prop.blockSides) continue;

			let left = prop.x;
			let top = GROUND_Y - prop.hitboxH;
			let right = left + prop.hitboxW;

			let overlapsVertically = (position.y + PLAYER_HEIGHT > top + 0.1) && (position.y < GROUND_Y - 0.1);
			let overlapsHorizontally = (position.x + PLAYER_WIDTH > left) && (position.x < right);

			if (overlapsVertically && overlapsHorizontally)
			{
				if (previousX + PLAYER_WIDTH <= left) position.x = left - PLAYER_WIDTH;
				else if (previousX >= right) position.x = right;
			}
		}
	}
function ResolveVerticalWorldCollision(scene, position, velocity, previousY, player)
	{
		let cols = sceneColumns[scene];
		let rows = sceneRows[scene];
		let map = sceneMaps[scene];

		let isFalling = velocity.y > 0.0;
		let isJumpingUp = velocity.y < 0.0;

		// TILE COLLISION //
		for (let row = 0; row < rows; ++row)
		{
			for (let col = 0; col < cols; ++col)
			{
				if (map[row * cols + col] != '#') continue;

				let tileLeft = col * TILE_SIZE;
				let tileTop = row * TILE_SIZE;
				let tileRight = tileLeft + TILE_SIZE;
				let tileBottom = tileTop + TILE_SIZE;

				let overlapsHorizontally = (position.x + PLAYER_WIDTH > tileLeft) && (position.x < tileRight);
				let previousBottom = previousY + PLAYER_HEIGHT;
				let currentBottom = position.y + PLAYER_HEIGHT;

				if (isFalling && overlapsHorizontally && previousBottom <= tileTop && currentBottom >= tileTop)
				{
					position.y = tileTop - PLAYER_HEIGHT;
					velocity.y = 0.0;
					player.jumpsRemaining = 2;
					player.grounded = true;
				}
				else if (isJumpingUp && overlapsHorizontally && previousY >= tileBottom && position.y <= tileBottom)
				{
					position.y = tileBottom;
					velocity.y = 0.0;
				}
			}
		}

		// PROP LANDING //
		for (const prop of solidProps)
		{
			if (prop.scene != scene || !prop.standableTop) continue;

			let left = prop.x;
			let top = GROUND_Y - prop.hitboxH;
			let right = left + prop.hitboxW;

			let overlapsHorizontally = (position.x + PLAYER_WIDTH > left) && (position.x < right);
			let previousBottom = previousY + PLAYER_HEIGHT;
			let currentBottom = position.y + PLAYER_HEIGHT;

			if (isFalling && overlapsHorizontally && previousBottom <= top && currentBottom >= top)
			{
				position.y = top - PLAYER_HEIGHT;
				velocity.y = 0.0;
				player.jumpsRemaining = 2;
				player.grounded = true;
			}
		}
	}
function CheckPortalTransition(player)
	{
		if (player.portalCooldown > 0.0) return false;

		let playerHitbox = {x:player.position.x,y:player.position.y,w:PLAYER_WIDTH,h:PLAYER_HEIGHT};

		if (currentScene == 0)
		{
			let portalRect = {x:sceneWidths[0] - 150.0,y:GROUND_Y - PORTAL_DRAW_H,w:PORTAL_DRAW_W,h:PORTAL_DRAW_H};
			if (SDL_HasRectIntersectionFloat( playerHitbox, portalRect))
			{
				if (gearsCollected < 3) { showHint("Collect all three night-scene gears before entering the portal."); return false; }
 currentScene = 1;
				player.position = {x:185.0,y:GROUND_Y - PLAYER_HEIGHT};
				player.velocity = {x:0.0,y:0.0};
				player.portalCooldown = 1.0;
				log("Entered Scene 2.\n");
				return true;
			}
		}
		else
		{
			let portalRect = {x:75.0,y:GROUND_Y - PORTAL_DRAW_H,w:PORTAL_DRAW_W,h:PORTAL_DRAW_H};
			if (SDL_HasRectIntersectionFloat( playerHitbox, portalRect))
			{
				currentScene = 0;
				player.position = {x:sceneWidths[0] - 230.0,y:GROUND_Y - PLAYER_HEIGHT};
				player.velocity = {x:0.0,y:0.0};
				player.portalCooldown = 1.0;
				log("Returned to Scene 1.\n");
				return true;
			}
		}

		return false;
	}
function TriggerGrassSway(currentScene, hitbox, directionX)
	{
		if (directionX == 0.0) return;

		let dir = (directionX > 0.0) ? 1.0 : -1.0;

		const triggerLayer = (layer) => {
			for (const grass of layer)
			{
				let rect = {x:grass.worldX,y:grass.worldY - NUDI_DRAW_H,w:NUDI_DRAW_W,h:NUDI_DRAW_H};
				if (SDL_HasRectIntersectionFloat( hitbox, rect))
				{
					grass.swayTimer = 0.6;
					grass.swayDirection = dir;
				}
			}
			};

		triggerLayer(nudiBack[currentScene]);
		triggerLayer(nudiFront[currentScene]);
	}
function UpdateWorld(currentScene, player, deltaSeconds)
	{
		// CLOUDS //
		for (let i = 0; i < CLOUD_COUNT; ++i)
		{
			clouds[i].rect.x += clouds[i].speed * deltaSeconds;
			if (clouds[i].rect.x >= (WINDOW_WIDTH))
			{
				let texIndex = SDL_rand(CLOUD_TEXTURE_COUNT);
				let texW = 0.0;
				let texH = 0.0;
				texW=cloudTextures[texIndex].image.width; texH=cloudTextures[texIndex].image.height;

				let scale = 0.35 + (Math.random() * 0.45);
				clouds[i].textureIndex = texIndex;
				clouds[i].rect.w = texW * scale;
				clouds[i].rect.h = texH * scale;
				clouds[i].rect.x = -clouds[i].rect.w - (Math.random() * 150.0);
				clouds[i].rect.y = 15.0 + (Math.random() * 210.0);
				clouds[i].speed = MIN_CLOUD_SPEED + Math.random() * (MAX_CLOUD_SPEED - MIN_CLOUD_SPEED);
			}
		}

		// MAN O WAR //
		if (currentScene == 0)
		{
			for (let i = 0; i < MAN_O_WAR_COUNT; ++i)
			{
				manOWars[i].x += manOWars[i].speed * deltaSeconds;
				if (manOWars[i].x >= (WINDOW_WIDTH))
				{
					manOWars[i].x = -MAN_O_WAR_DRAW_W - (Math.random() * 160.0);
					manOWars[i].baseY = 85.0 + (Math.random() * 90.0);
					manOWars[i].speed = MIN_MOW_SPEED + Math.random() * (MAX_MOW_SPEED - MIN_MOW_SPEED);
				}
			}
		}

		// PORTAL ANIMATION //
		portalAnimTimer += deltaSeconds;
		if (portalAnimTimer >= PORTAL_FRAME_DURATION)
		{
			portalAnimTimer -= PORTAL_FRAME_DURATION;
			portalCurrentFrame = (portalCurrentFrame + 1) % 3;
		}

		// SWAY GRASS //
		for (const grass of nudiBack[currentScene])
		{
			if (grass.swayTimer > 0.0) grass.swayTimer = Math.max(0.0, grass.swayTimer - deltaSeconds);
		}
		for (const grass of nudiFront[currentScene])
		{
			if (grass.swayTimer > 0.0) grass.swayTimer = Math.max(0.0, grass.swayTimer - deltaSeconds);
		}

		let playerHitbox = {x:player.position.x,y:player.position.y,w:PLAYER_WIDTH,h:PLAYER_HEIGHT};
		TriggerGrassSway(currentScene, playerHitbox, player.moveDirection.x);

		// SWAY SEAWEED //
		let activeSeaweeds = (currentScene == 0) ? seaweedsScene1 : seaweedsScene2;
		let activeCount = (currentScene == 0) ? SEAWEED_S1_COUNT : SEAWEED_S2_COUNT;
		for (let i = 0; i < activeCount; ++i)
		{
			let weedRect = {x:activeSeaweeds[i].worldX,y:GROUND_Y - SEAWEED_DRAW_H,w:SEAWEED_DRAW_W,h:SEAWEED_DRAW_H};
			if (player.moveDirection.x != 0.0 && SDL_HasRectIntersectionFloat( playerHitbox, weedRect))
			{
				activeSeaweeds[i].swayTimer = 0.75;
				activeSeaweeds[i].swayDirection = (player.moveDirection.x > 0.0) ? 1.0 : -1.0;
			}
			else if (activeSeaweeds[i].swayTimer > 0.0)
			{
				activeSeaweeds[i].swayTimer = Math.max(0.0, activeSeaweeds[i].swayTimer - deltaSeconds);
			}
		}
	}
function RenderWorldBackground(renderer, currentScene, cameraX, animTime)
	{
		let cols = sceneColumns[currentScene];
		let rows = sceneRows[currentScene];
		let worldWidth = sceneWidths[currentScene];
		let map = sceneMaps[currentScene];

		// SKY //
		SDL_RenderTexture(renderer, (currentScene == 0) ? bgNightTexture : bgDayTexture, null, null);
		if (currentScene == 0)
		{
			const PARALLAX_STARS = 0.08;
			let starOffset = fmod(cameraX * PARALLAX_STARS, (WINDOW_WIDTH));
			let starRect1 = {x:-starOffset,y:0.0,w:(WINDOW_WIDTH),h:(WINDOW_HEIGHT)};
			let starRect2 = {x:(WINDOW_WIDTH) - starOffset,y:0.0,w:(WINDOW_WIDTH),h:(WINDOW_HEIGHT)};
			SDL_RenderTexture(renderer, starsTexture, null, starRect1);
			SDL_RenderTexture(renderer, starsTexture, null, starRect2);
		}
		else
		{
			for (let i = 0; i < CLOUD_COUNT; ++i)
			{
				let tex = cloudTextures[clouds[i].textureIndex];
				SDL_RenderTexture(renderer, tex, null, clouds[i].rect);
			}
		}

		// PARALLAX //
		let nautilusSet = (currentScene == 0) ? giantNautilusNightTextures : giantNautilusDayTextures;

		for (let i = 0; i < GIANT_NAUTILUS_COUNT; ++i)
		{
			let tex = nautilusSet[giantNautilusBack[i].textureIndex];
			SDL_SetTextureColorMod(tex, (currentScene == 0) ? 95 : 215, (currentScene == 0) ? 115 : 225, (currentScene == 0) ? 155 : 240);
			let screenX = giantNautilusBack[i].worldX - (cameraX * PARALLAX_BACK);
			let bgRect = {x:screenX,y:(WINDOW_HEIGHT) - GIANT_NAUTILUS_BACK_H + 85.0,w:GIANT_NAUTILUS_BACK_W,h:GIANT_NAUTILUS_BACK_H};
			SDL_RenderTexture(renderer, tex, null, bgRect);
			SDL_SetTextureColorMod(tex, 255, 255, 255);
		}

		for (let i = 0; i < GIANT_NAUTILUS_COUNT; ++i)
		{
			let tex = nautilusSet[giantNautilusFront[i].textureIndex];
			SDL_SetTextureColorMod(tex, (currentScene == 0) ? 140 : 255, (currentScene == 0) ? 160 : 255, (currentScene == 0) ? 200 : 255);
			let screenX = giantNautilusFront[i].worldX - (cameraX * PARALLAX_FRONT);
			let bgRect = {x:screenX,y:(WINDOW_HEIGHT) - GIANT_NAUTILUS_FRONT_H + 75.0,w:GIANT_NAUTILUS_FRONT_W,h:GIANT_NAUTILUS_FRONT_H};
			SDL_RenderTexture(renderer, tex, null, bgRect);
			SDL_SetTextureColorMod(tex, 255, 255, 255);
		}

		// MAN O WAR //
		if (currentScene == 0)
		{
			for (let i = 0; i < MAN_O_WAR_COUNT; ++i)
			{
				let bobY = manOWars[i].baseY + (Math.sin((animTime * 1.1) + manOWars[i].phase) * 14.0);
				let manRect = {x:manOWars[i].x,y:bobY,w:MAN_O_WAR_DRAW_W,h:MAN_O_WAR_DRAW_H};
				SDL_RenderTexture(renderer, manOWarTexture, null, manRect);
			}
		}

		// BACK GRASS //
		let nudiSet = (currentScene == 0) ? nudiNightTextures : nudiDayTextures;
		for (const grass of nudiBack[currentScene])
		{
			let tex = nudiSet[grass.textureIndex];
			SDL_SetTextureColorMod(tex, 180, 200, 215);
			let nudiRect = {x:grass.worldX - cameraX,y:grass.worldY - NUDI_DRAW_H + 18.0,w:NUDI_DRAW_W,h:NUDI_DRAW_H};
			let pivot = {x:nudiRect.w * 0.5,y:nudiRect.h};
			let angle = Math.sin(grass.swayTimer * 18.0) * 18.0 * grass.swayTimer * grass.swayDirection;
			SDL_RenderTextureRotated(renderer, tex, null, nudiRect, angle, pivot, SDL_FLIP_NONE);
			SDL_SetTextureColorMod(tex, 255, 255, 255);
		}

		// TERRAIN //
		for (let row = 0; row < rows; ++row)
		{
			for (let col = 0; col < cols; ++col)
			{
				if (map[row * cols + col] == '#')
				{
					let tileRect = {x:(col * TILE_SIZE) - cameraX,y:row * TILE_SIZE,w:TILE_SIZE,h:TILE_SIZE};
					SDL_RenderTexture(renderer, groundTexture, null, tileRect);
				}
			}
		}

		// SEAWEED //
		let activeSeaweedTex = (currentScene == 0) ? seaweedNightTexture : seaweedDayTexture;
		let activeSeaweeds = (currentScene == 0) ? seaweedsScene1 : seaweedsScene2;
		let activeCount = (currentScene == 0) ? SEAWEED_S1_COUNT : SEAWEED_S2_COUNT;
		for (let i = 0; i < activeCount; ++i)
		{
			let weedRect = {x:activeSeaweeds[i].worldX - cameraX,y:GROUND_Y - SEAWEED_DRAW_H + 18.0,w:SEAWEED_DRAW_W,h:SEAWEED_DRAW_H};
			let pivot = {x:weedRect.w * 0.5,y:weedRect.h};
			let angle = Math.sin(activeSeaweeds[i].swayTimer * 14.0) * 14.0 * activeSeaweeds[i].swayTimer * activeSeaweeds[i].swayDirection;
			SDL_RenderTextureRotated(renderer, activeSeaweedTex, null, weedRect, angle, pivot, SDL_FLIP_NONE);
		}

		// SOLID PROPS //
		for (const prop of solidProps)
		{
			if (prop.scene != currentScene) continue;

			let propTex = treeNightTexture;
			if (prop.type == 1) propTex = bushTexture;
			else if (prop.type == 2) propTex = treeDay1Texture;

			let offsetX = (prop.drawW - prop.hitboxW) * 0.5;
			let propRect = {x:prop.x - cameraX - offsetX,y:GROUND_Y - prop.drawH + 12.0,w:prop.drawW,h:prop.drawH};
			SDL_RenderTexture(renderer, propTex, null, propRect);
		}

		// DAY TREE //
		if (currentScene == 1)
		{
			let tree2Rect = {x:DAY_TREE2_X - cameraX,y:GROUND_Y - DAY_TREE2_DRAW_H + 12.0,w:DAY_TREE2_DRAW_W,h:DAY_TREE2_DRAW_H};
			SDL_RenderTexture(renderer, treeDay2Texture, null, tree2Rect);
		}

		// PORTAL //
		let portalSrc = {x:portalCurrentFrame * PORTAL_FRAME_W,y:0.0,w:PORTAL_FRAME_W,h:PORTAL_FRAME_H};
		if (currentScene == 0)
		{
			let portalDst = {x:worldWidth - 150.0 - cameraX,y:GROUND_Y - PORTAL_DRAW_H,w:PORTAL_DRAW_W,h:PORTAL_DRAW_H};
			SDL_RenderTexture(renderer, portalLeftTexture, portalSrc, portalDst);
		}
		else
		{
			let portalDst = {x:75.0 - cameraX,y:GROUND_Y - PORTAL_DRAW_H,w:PORTAL_DRAW_W,h:PORTAL_DRAW_H};
			SDL_RenderTexture(renderer, portalRightTexture, portalSrc, portalDst);
		}
	}
function RenderWorldForeground(renderer, currentScene, cameraX)
	{
		// FRONT GRASS //
		let nudiSet = (currentScene == 0) ? nudiNightTextures : nudiDayTextures;
		for (const grass of nudiFront[currentScene])
		{
			let tex = nudiSet[grass.textureIndex];
			SDL_SetTextureColorMod(tex, 200, 220, 235);
			let nudiRect = {x:grass.worldX - cameraX,y:grass.worldY - NUDI_DRAW_H + 22.0,w:NUDI_DRAW_W,h:NUDI_DRAW_H};
			let pivot = {x:nudiRect.w * 0.5,y:nudiRect.h};
			let angle = Math.sin(grass.swayTimer * 18.0) * 18.0 * grass.swayTimer * grass.swayDirection;
			SDL_RenderTextureRotated(renderer, tex, null, nudiRect, angle, pivot, SDL_FLIP_NONE);
			SDL_SetTextureColorMod(tex, 255, 255, 255);
		}
	}

	
