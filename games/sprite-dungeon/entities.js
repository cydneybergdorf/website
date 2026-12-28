
	// TEXTURES //
	let gearTexture = null;
	let fishTexture = null;
	let fishHappyTexture = null;
	let jellyNightTexture = null;
	let jellyDayTexture = null;
	let shipTexture = null;
	let shipRepairTexture = null;
	let frogIdleGearTexture = null;
	let frogRunGearTexture = null;
	let frogRunEmptyTexture = null;

	const FAIRY_FRAME_COUNT = 4;
	let seaFairyTextures = Array(FAIRY_FRAME_COUNT).fill(null);

	// SEA FAIRY //
	let seaFairyPosition = {x:300.0,y:560.0};
	let seaFairyWaypoint = 0;
	let fairyAnimTimer = 0.0;
	let fairyCurrentFrame = 0;
	let seaFairyCollected = false;
	const FAIRY_HITBOX_SIZE = 56.0;
	const FAIRY_DRAW_SIZE = 96.0;
	const FAIRY_FRAME_DURATION = 0.14;

	// GEARS //
	

	const gears = [{scene:0,position:{x:340.0,y:610.0},collected:false},{scene:0,position:{x:1210.0,y:440.0},collected:false},{scene:1,position:{x:1830.0,y:610.0},collected:false}];

	let gearAnimTimer = 0.0;
	let gearCurrentFrame = 0;
	const GEAR_SIZE = 48.0;
	const GEAR_DRAW_SIZE = 240.0;
	const GEAR_FRAME_SIZE = 256.0;
	const GEAR_FRAME_DURATION = 0.10;

	// GOLD GEARS //
	

	let collectingGears = [];

	// TELESCOPE FISH //
	let fishTriggered = false;
	let fishRewardGiven = false;
	let fishRemoved = false;
	let fishPostGiftTimer = 0.0;
	let fishAnimTimer = 0.0;
	let fishCurrentFrame = 0;
	let fishX = 1850.0;
	let fishFacingLeft = true;
	const FISH_FRAME_DURATION = 0.12;
	const FISH_CHASE_SPEED = 175.0;
	const FISH_Y = 600.0;
	const FISH_HITBOX_WIDTH = 64.0;
	const FISH_HITBOX_HEIGHT = 72.0;
	const FISH_FRAME_WIDTH = 288.0;
	const FISH_FRAME_HEIGHT = 320.0;
	const FISH_DRAW_WIDTH = 288.0;
	const FISH_DRAW_HEIGHT = 320.0;

	// JELLYFISH //
	const JELLY_BOB_AMPLITUDE = 75.0;
	const JELLY_BOB_SPEED = 0.9;
	const JELLY_HITBOX_WIDTH = 48.0;
	const JELLY_HITBOX_HEIGHT = 72.0;
	const JELLY_DRAW_WIDTH = 128.0;
	const JELLY_DRAW_HEIGHT = 232.0;

	

	const jellyfishes = [{scene:0,x:760.0,baseY:515.0,currentY:515.0,phase:0.0,planted:false,squish:0.0},{scene:0,x:1380.0,baseY:515.0,currentY:515.0,phase:2.2,planted:false,squish:0.0},{scene:1,x:700.0,baseY:600.0,currentY:600.0,phase:0.0,planted:true,squish:0.0},{scene:1,x:810.0,baseY:600.0,currentY:600.0,phase:0.0,planted:true,squish:0.0},{scene:1,x:920.0,baseY:600.0,currentY:600.0,phase:0.0,planted:true,squish:0.0},{scene:1,x:1030.0,baseY:600.0,currentY:600.0,phase:0.0,planted:true,squish:0.0},{scene:1,x:1140.0,baseY:600.0,currentY:600.0,phase:0.0,planted:true,squish:0.0}];

	// ALIEN FROG //
	const FrogState = {"IntroEscape": "IntroEscape", "HidingRight": "HidingRight", "EscapingToLeft": "EscapingToLeft", "HidingLeft": "HidingLeft", "FleeingOffScreen": "FleeingOffScreen"};

	const FROG_FRAME_W = 272.0;
	const FROG_FRAME_H = 320.0;
	const FROG_DRAW_W = 240.0;
	const FROG_DRAW_H = 280.0;
	const FROG_HITBOX_W = 90.0;
	const FROG_HITBOX_H = 110.0;
	const FROG_JELLY_BARRIER_X = 1230.0;

	let frogState = FrogState.IntroEscape;
	let frogIntroStep = 0;
	let frogEscapeStep = 0;
	let frogPos = {x:290.0,y:GROUND_Y - FROG_HITBOX_H};
	let frogFacingRight = true;
	let frogHasGear = true;
	let frogRemoved = false;
	let frogAnimTimer = 0.0;
	let frogCurrentFrame = 0;

	// SHIP //
	const SHIP_X = 110.0;
	const SHIP_DRAW_WIDTH = 180.0;
	const SHIP_DRAW_HEIGHT = 150.0;
	const SHIP_Y = GROUND_Y - SHIP_DRAW_HEIGHT;
	const SHIP_FRAME_WIDTH = 352.0;
	const SHIP_FRAME_HEIGHT = 320.0;
	const SHIP_FRAME_DURATION = 0.18;

	let shipPosX = SHIP_X;
	let shipPosY = SHIP_Y;
	let shipAnimTimer = 0.0;
	let shipCrashFrame = 0;
	let gearsInstalled = 0;
function SpawnCollectingGear(player, cameraX)
	{
		let effect={isFlying:false,timer:0,screenX:0,screenY:0,startX:0,startY:0,size:GEAR_DRAW_SIZE};
		effect.screenX = (player.position.x + (PLAYER_WIDTH * 0.5)) - cameraX;
		effect.screenY = player.position.y - 52.0;
		collectingGears.push(effect);
	}
function InitializeEntities(renderer)
	{
		let fairyFiles = [
			"Assets/sea_fairy_night_01.bmp", "Assets/sea_fairy_night_02.bmp",
			"Assets/sea_fairy_night_03.bmp", "Assets/sea_fairy_night_04.bmp"
		];

		for (let i = 0; i < FAIRY_FRAME_COUNT; ++i)
		{
			seaFairyTextures[i] = LoadTexture(renderer, fairyFiles[i]);
			if (seaFairyTextures[i] == null) return false;
		}

		gearTexture = LoadTexture(renderer, "Assets/ship_gear.bmp");
		fishTexture = LoadTexture(renderer, "Assets/telescope_fish_chase.bmp");
		fishHappyTexture = LoadTexture(renderer, "Assets/telescope_fish_happy.bmp");
		jellyNightTexture = LoadTexture(renderer, "Assets/floating_jellyfish_night.bmp");
		jellyDayTexture = LoadTexture(renderer, "Assets/floating_jellyfish_day.bmp");
		shipTexture = LoadTexture(renderer, "Assets/spaceship_post_crash.bmp");
		shipRepairTexture = LoadTexture(renderer, "Assets/spaceship_repair_stages.bmp");
		frogIdleGearTexture = LoadTexture(renderer, "Assets/alien_frog_idle_with_gear.bmp");
		frogRunGearTexture = LoadTexture(renderer, "Assets/alien_frog_run_with_gear.bmp");
		frogRunEmptyTexture = LoadTexture(renderer, "Assets/alien_frog_run_empty.bmp");

		return gearTexture != null && fishTexture != null && fishHappyTexture != null &&
			jellyNightTexture != null && jellyDayTexture != null &&
			shipTexture != null && shipRepairTexture != null &&
			frogIdleGearTexture != null && frogRunGearTexture != null && frogRunEmptyTexture != null;
	}
function ResetEntities()
	{
		for (const gear of gears) gear.collected = false;
		collectingGears.length=0;

		seaFairyPosition = {x:300.0,y:560.0};
		seaFairyWaypoint = 0;
		seaFairyCollected = false;

		fishX = 1850.0;
		fishTriggered = false;
		fishRewardGiven = false;
		fishRemoved = false;
		fishPostGiftTimer = 0.0;
		fishCurrentFrame = 0;

		frogState = FrogState.IntroEscape;
		frogIntroStep = 0;
		frogEscapeStep = 0;
		frogPos = {x:290.0,y:GROUND_Y - FROG_HITBOX_H};
		frogFacingRight = true;
		frogHasGear = true;
		frogRemoved = false;

		shipPosX = SHIP_X;
		shipPosY = SHIP_Y;
		gearsInstalled = 0;

		for (const jelly of jellyfishes) jelly.squish = 0.0;
	}
function ResolvePlantedJellyCollision(scene, position, previousX)
	{
		for (const jelly of jellyfishes)
		{
			if (jelly.scene != scene || !jelly.planted) continue;

			let left = jelly.x;
			let top = GROUND_Y - 120.0;
			let right = left + JELLY_HITBOX_WIDTH;

			let overlapsVertically = (position.y + PLAYER_HEIGHT > top + 0.1) && (position.y < GROUND_Y - 0.1);
			let overlapsHorizontally = (position.x + PLAYER_WIDTH > left) && (position.x < right);

			if (overlapsVertically && overlapsHorizontally)
			{
				if (previousX + PLAYER_WIDTH <= left) position.x = left - PLAYER_WIDTH;
				else if (previousX >= right) position.x = right;
			}
		}
	}
function UpdateShipVictoryFlight(deltaSeconds)
	{
		shipPosX += 360.0 * deltaSeconds;
		shipPosY -= 210.0 * deltaSeconds;
	}
function HasShipExitedScreen(cameraX)
	{
		return (shipPosX - cameraX > (WINDOW_WIDTH)) || (shipPosY + SHIP_DRAW_HEIGHT < 0.0);
	}
function UpdateEntities(currentScene, player, cameraX, animTime, deltaSeconds)
	{
		let worldWidth = GetSceneWidth(currentScene);
		let playerSpeed = (player.speedBoostTimer > 0.0) ? 400.0 : 250.0;
		let playerHitbox = {x:player.position.x,y:player.position.y,w:PLAYER_WIDTH,h:PLAYER_HEIGHT};

		// SEA FAIRY //
		if (currentScene == 0 && !seaFairyCollected)
		{
			fairyAnimTimer += deltaSeconds;
			if (fairyAnimTimer >= FAIRY_FRAME_DURATION)
			{
				fairyAnimTimer -= FAIRY_FRAME_DURATION;
				fairyCurrentFrame = (fairyCurrentFrame + 1) % FAIRY_FRAME_COUNT;
			}

			if (player.hasMoved && seaFairyWaypoint < 4)
			{
				const waypoints = [{x:450.0,y:555.0},{x:560.0,y:545.0},{x:780.0,y:440.0},{x:1010.0,y:455.0}];

				let target = waypoints[seaFairyWaypoint];
				let dx = target.x - seaFairyPosition.x;
				let dy = target.y - seaFairyPosition.y;
				let dist = Math.sqrt((dx * dx) + (dy * dy));
				if (dist < 8.0)
				{
					seaFairyWaypoint++;
				}
				else
				{
					let fairySpeed = 210.0;
					seaFairyPosition.x += (dx / dist) * fairySpeed * deltaSeconds;
					seaFairyPosition.y += (dy / dist) * fairySpeed * deltaSeconds;
				}
			}

			let fairyHitbox = {x:seaFairyPosition.x,y:seaFairyPosition.y,w:FAIRY_HITBOX_SIZE,h:FAIRY_HITBOX_SIZE};
			if (player.hasMoved && SDL_HasRectIntersectionFloat( playerHitbox, fairyHitbox))
			{
				seaFairyCollected = true;
				player.speedBoostTimer = 5.0;
				log("You crash landed on an alien planet and ate the first thing you saw... That's brave. You feel like you can run faster for a short amount of time.\n");
			}
		}

		// GEARS //
		for (const gear of gears)
		{
			if (gear.collected || gear.scene != currentScene) continue;

			let gearHitbox = {x:gear.position.x,y:gear.position.y,w:GEAR_SIZE,h:GEAR_SIZE};
			if (SDL_HasRectIntersectionFloat( playerHitbox, gearHitbox))
			{
				gear.collected = true;
				gearsCollected++;
				SpawnCollectingGear(player, cameraX);
				log("Gears collected: %d / 5\n", gearsCollected);
			}
		}

		// TELESCOPE FISH //
		if (currentScene == 0 && !fishRemoved)
		{
			let fishMoveDir = 0.0;

			if (!fishRewardGiven)
			{
				if (!fishTriggered && ((player.position.x >= 880.0 && player.position.y <= 490.0) || player.position.x >= 1550.0))
				{
					fishTriggered = true;
				}

				if (fishTriggered)
				{
					let deltaX = player.position.x - fishX;
					if (deltaX < -2.0)
					{
						fishX -= FISH_CHASE_SPEED * deltaSeconds;
						fishFacingLeft = true;
						fishMoveDir = -1.0;
					}
					else if (deltaX > 2.0)
					{
						fishX += FISH_CHASE_SPEED * deltaSeconds;
						fishFacingLeft = false;
						fishMoveDir = 1.0;
					}

					fishX = Math.min(fishX, worldWidth - 320.0);

					let fishHitbox = {x:fishX,y:FISH_Y,w:FISH_HITBOX_WIDTH,h:FISH_HITBOX_HEIGHT};
					if (player.portalCooldown <= 0.0 && SDL_HasRectIntersectionFloat( playerHitbox, fishHitbox))
					{
						fishRewardGiven = true;
						fishPostGiftTimer = 3.0;
						fishCurrentFrame = 0;
						fishAnimTimer = 0.0;
						gearsCollected++;
						SpawnCollectingGear(player, cameraX);
						log("Oh, thank goodness... he was nice. The Telescope Fish handed you a gear! Gears collected: %d / 5\n", gearsCollected);
					}
				}
			}
			else
			{
				if (fishPostGiftTimer > 0.0)
				{
					fishPostGiftTimer -= deltaSeconds;
				}
				else
				{
					fishFacingLeft = false;
					fishMoveDir = 1.0;
					fishX += 240.0 * deltaSeconds;
					if (fishX > worldWidth + 200.0) fishRemoved = true;
				}
			}

			if (fishMoveDir != 0.0)
			{
				let fishGrassBox = {x:fishX,y:GROUND_Y - 64.0,w:FISH_HITBOX_WIDTH,h:64.0};
				TriggerGrassSway(0, fishGrassBox, fishMoveDir);
			}

			if (fishTriggered || fishRewardGiven)
			{
				fishAnimTimer += deltaSeconds;
				if (fishAnimTimer >= FISH_FRAME_DURATION)
				{
					fishAnimTimer -= FISH_FRAME_DURATION;
					let totalFrames = (fishRewardGiven && fishPostGiftTimer > 0.0) ? 3 : 9;
					fishCurrentFrame = (fishCurrentFrame + 1) % totalFrames;
				}
			}
		}

		// ALIEN FROG //
		if (currentScene == 1 && !frogRemoved)
		{
			let frogSpeed = playerSpeed + 110.0;
			let previousFrogX = frogPos.x;

			frogAnimTimer += deltaSeconds;
			if (frogAnimTimer >= 0.12)
			{
				frogAnimTimer -= 0.12;
				frogCurrentFrame = (frogCurrentFrame + 1) % 4;
			}

			if (frogState == FrogState.IntroEscape)
			{
				const introPath = [{x:380.0,y:320.0},{x:680.0,y:340.0},{x:950.0,y:370.0},{x:1260.0,y:370.0},{x:1420.0,y:GROUND_Y - FROG_HITBOX_H}];
				let target = introPath[frogIntroStep];
				let dx = target.x - frogPos.x;
				let dy = target.y - frogPos.y;
				let dist = Math.sqrt((dx * dx) + (dy * dy));
				frogFacingRight = (dx >= 0.0);
				if (dist < 14.0)
				{
					frogIntroStep++;
					if (frogIntroStep >= 5) frogState = FrogState.HidingRight;
				}
				else
				{
					frogPos.x += (dx / dist) * frogSpeed * deltaSeconds;
					frogPos.y += (dy / dist) * frogSpeed * deltaSeconds;
				}
			}
			else if (frogState == FrogState.HidingRight)
			{
				let dxToPlayer = player.position.x - frogPos.x;
				let sameLevel = Math.abs(player.position.y - frogPos.y) < 100.0;

				if (sameLevel && Math.abs(dxToPlayer) < 280.0)
				{
					if (dxToPlayer < 0.0)
					{
						frogFacingRight = true;
						if (frogPos.x < worldWidth - 220.0)
						{
							frogPos.x += frogSpeed * deltaSeconds;
						}
						else
						{
							frogEscapeStep = 0;
							frogState = FrogState.EscapingToLeft;
						}
					}
					else
					{
						frogFacingRight = false;
						if (frogPos.x > FROG_JELLY_BARRIER_X)
						{
							frogPos.x -= frogSpeed * deltaSeconds;
						}
					}
				}
			}
			else if (frogState == FrogState.EscapingToLeft)
			{
				const escapeLeftPath = [{x:Math.max(1250.0, player.position.x),y:240.0},{x:1120.0,y:350.0},{x:740.0,y:350.0},{x:450.0,y:260.0},{x:330.0,y:GROUND_Y - FROG_HITBOX_H}];
				let target = escapeLeftPath[frogEscapeStep];
				let dx = target.x - frogPos.x;
				let dy = target.y - frogPos.y;
				let dist = Math.sqrt((dx * dx) + (dy * dy));
				frogFacingRight = (dx >= 0.0);
				if (dist < 14.0)
				{
					frogEscapeStep++;
					if (frogEscapeStep >= 5) frogState = FrogState.HidingLeft;
				}
				else
				{
					frogPos.x += (dx / dist) * frogSpeed * deltaSeconds;
					frogPos.y += (dy / dist) * frogSpeed * deltaSeconds;
				}
			}
			else if (frogState == FrogState.HidingLeft)
			{
				if (Math.abs(player.position.x - frogPos.x) < 260.0)
				{
					frogIntroStep = 0;
					frogState = FrogState.IntroEscape;
				}
			}
			else if (frogState == FrogState.FleeingOffScreen)
			{
				frogFacingRight = true;
				frogPos.x += frogSpeed * deltaSeconds;
				if (frogPos.x > worldWidth + 250.0) frogRemoved = true;
			}

			if (frogHasGear && frogState == FrogState.HidingRight && player.position.x > frogPos.x)
			{
				let frogHitbox = {x:frogPos.x,y:frogPos.y,w:FROG_HITBOX_W,h:FROG_HITBOX_H};
				if (SDL_HasRectIntersectionFloat( playerHitbox, frogHitbox))
				{
					frogHasGear = false;
					frogState = FrogState.FleeingOffScreen;
					gearsCollected++;
					SpawnCollectingGear(player, cameraX);
					log("You trapped the Alien Frog and got your gear back, but you feel bad for scaring him... Gears collected: %d / 5\n", gearsCollected);
				}
			}

			let frogDeltaX = frogPos.x - previousFrogX;
			if (frogDeltaX != 0.0)
			{
				let frogGrassBox = {x:frogPos.x,y:frogPos.y,w:FROG_HITBOX_W,h:FROG_HITBOX_H};
				TriggerGrassSway(1, frogGrassBox, frogDeltaX);
			}
		}

		// GOLD GEARS //
		for (let ix=0; ix<collectingGears.length; )
		{
			collectingGears[ix].timer += deltaSeconds;

			if (!collectingGears[ix].isFlying)
			{
				collectingGears[ix].screenX = (player.position.x + (PLAYER_WIDTH * 0.5)) - cameraX;
				collectingGears[ix].screenY = player.position.y - 52.0 + (Math.sin(collectingGears[ix].timer * 6.0) * 5.0);
				collectingGears[ix].size = GEAR_DRAW_SIZE;

				if (collectingGears[ix].timer >= 1.2)
				{
					collectingGears[ix].isFlying = true;
					collectingGears[ix].timer = 0.0;
					collectingGears[ix].startX = collectingGears[ix].screenX;
					collectingGears[ix].startY = collectingGears[ix].screenY;
				}
				++ix;
			}
			else
			{
				let t = clamp(collectingGears[ix].timer / 0.65, 0.0, 1.0);
				let smoothT = t * t * (3.0 - (2.0 * t));

				collectingGears[ix].screenX = collectingGears[ix].startX + ((55.0 - collectingGears[ix].startX) * smoothT);
				collectingGears[ix].screenY = collectingGears[ix].startY + ((60.0 - collectingGears[ix].startY) * smoothT);
				collectingGears[ix].size = GEAR_DRAW_SIZE - ((GEAR_DRAW_SIZE - 24.0) * smoothT);

				if (t >= 1.0)
				{
					hudGearsDisplayed = Math.min(5, hudGearsDisplayed + 1);
					collectingGears.splice(ix,1);
				}
				else
				{
					++ix;
				}
			}
		}

		// IDLE ANIMATIONS //
		gearAnimTimer += deltaSeconds;
		if (gearAnimTimer >= GEAR_FRAME_DURATION)
		{
			gearAnimTimer -= GEAR_FRAME_DURATION;
			gearCurrentFrame = (gearCurrentFrame + 1) % 8;
		}

		shipAnimTimer += deltaSeconds;
		if (shipAnimTimer >= SHIP_FRAME_DURATION)
		{
			shipAnimTimer -= SHIP_FRAME_DURATION;
			shipCrashFrame = (shipCrashFrame + 1) % 4;
		}

		// JELLYFISH //
		for (const jelly of jellyfishes)
		{
			if (jelly.scene != currentScene) continue;

			if (!jelly.planted)
			{
				jelly.currentY = jelly.baseY + (Math.sin((animTime * JELLY_BOB_SPEED) + jelly.phase) * JELLY_BOB_AMPLITUDE);
			}
			else
			{
				jelly.currentY = GROUND_Y - JELLY_HITBOX_HEIGHT;

				let playerCenterX = player.position.x + (PLAYER_WIDTH * 0.5);
				let jellyCenterX = jelly.x + (JELLY_HITBOX_WIDTH * 0.5);
				let playerOverJelly = player.grounded && player.position.y < 520.0 && Math.abs(playerCenterX - jellyCenterX) < 48.0;

				if (playerOverJelly) jelly.squish = Math.min(1.0, jelly.squish + (deltaSeconds * 9.0));
				else jelly.squish = Math.max(0.0, jelly.squish - (deltaSeconds * 5.0));
			}

			let jellyHitbox = {x:jelly.x,y:jelly.currentY,w:JELLY_HITBOX_WIDTH,h:JELLY_HITBOX_HEIGHT};
			if (SDL_HasRectIntersectionFloat( playerHitbox, jellyHitbox) && player.damageCooldown <= 0.0)
			{
				player.health--;
				player.damageCooldown = 1.0;
				log("Ouch! That hurt... Health: %d / 3\n", player.health);

				if (player.health <= 0)
				{
					player.health = 0;
					gameState = GameState.Lost;
					return;
				}
			}
		}

		// SHIP VICTORY //
		if (currentScene == 0)
		{
			let shipHitbox = {x:shipPosX,y:shipPosY,w:SHIP_DRAW_WIDTH,h:SHIP_DRAW_HEIGHT};
			let touchingShip = SDL_HasRectIntersectionFloat( playerHitbox, shipHitbox);
			if (touchingShip) gearsInstalled = gearsCollected;

			if (touchingShip && gearsInstalled >= 5)
			{
				gameState = GameState.Won;
				log("All 5 gears installed. Ready to launch!\n");
			}
		}
	}
function RenderEntities(renderer, currentScene, player, cameraX, animTime)
	{
		// SHIP //
		if (currentScene == 0)
		{
			let activeShipTexture = (gearsInstalled == 0) ? shipTexture : shipRepairTexture;
			let shipFrameIndex = (gearsInstalled == 0) ? shipCrashFrame : clamp(gearsInstalled - 1, 0, 4);

			let shipSrcRect = {x:shipFrameIndex * SHIP_FRAME_WIDTH,y:0.0,w:SHIP_FRAME_WIDTH,h:SHIP_FRAME_HEIGHT};
			let shipDrawRect = {x:shipPosX - cameraX,y:shipPosY,w:SHIP_DRAW_WIDTH,h:SHIP_DRAW_HEIGHT};
			SDL_RenderTexture(renderer, activeShipTexture, shipSrcRect, shipDrawRect);
		}

		// SEA FAIRY //
		if (currentScene == 0 && !seaFairyCollected)
		{
			let fairyOffset = (FAIRY_DRAW_SIZE - FAIRY_HITBOX_SIZE) * 0.5;
			let bobOffset = Math.sin(animTime * 4.0) * 8.0;
			let fairyRect = {x:seaFairyPosition.x - cameraX - fairyOffset,y:seaFairyPosition.y - fairyOffset + bobOffset,w:FAIRY_DRAW_SIZE,h:FAIRY_DRAW_SIZE};
			SDL_RenderTexture(renderer, seaFairyTextures[fairyCurrentFrame], null, fairyRect);
		}

		// GEARS //
		let gearSrcRect = {x:gearCurrentFrame * GEAR_FRAME_SIZE,y:0.0,w:GEAR_FRAME_SIZE,h:GEAR_FRAME_SIZE};
		let gearDrawOffsetX = (GEAR_DRAW_SIZE - GEAR_SIZE) * 0.5;
		let gearDrawOffsetY = (GEAR_DRAW_SIZE - GEAR_SIZE) * 0.5;

		for (const gear of gears)
		{
			if (gear.collected || gear.scene != currentScene) continue;

			let gearDrawRect = {x:gear.position.x - cameraX - gearDrawOffsetX,y:gear.position.y - gearDrawOffsetY,w:GEAR_DRAW_SIZE,h:GEAR_DRAW_SIZE};
			SDL_RenderTexture(renderer, gearTexture, gearSrcRect, gearDrawRect);
		}

		// ALIEN FROG //
		if (currentScene == 1 && !frogRemoved)
		{
			let activeFrogTex = frogHasGear ? frogRunGearTexture : frogRunEmptyTexture;
			if (frogHasGear && (frogState == FrogState.HidingRight || frogState == FrogState.HidingLeft) && Math.abs(player.position.x - frogPos.x) >= 280.0)
			{
				activeFrogTex = frogIdleGearTexture;
			}

			let frogSrc = {x:frogCurrentFrame * FROG_FRAME_W,y:0.0,w:FROG_FRAME_W,h:FROG_FRAME_H};
			let frogOffsetX = (FROG_DRAW_W - FROG_HITBOX_W) * 0.5;
			let frogOffsetY = FROG_DRAW_H - FROG_HITBOX_H;
			let frogDst = {x:frogPos.x - cameraX - frogOffsetX,y:frogPos.y - frogOffsetY + 28.0,w:FROG_DRAW_W,h:FROG_DRAW_H};
			let frogFlip = frogFacingRight ? SDL_FLIP_NONE : SDL_FLIP_HORIZONTAL;
			SDL_RenderTextureRotated(renderer, activeFrogTex, frogSrc, frogDst, 0.0, null, frogFlip);
		}

		// JELLYFISH //
		let activeJellyTex = (currentScene == 0) ? jellyNightTexture : jellyDayTexture;
		let jellyOffsetX = (JELLY_DRAW_WIDTH - JELLY_HITBOX_WIDTH) * 0.5;
		let jellyOffsetY = JELLY_DRAW_HEIGHT - JELLY_HITBOX_HEIGHT;

		for (const jelly of jellyfishes)
		{
			if (jelly.scene != currentScene) continue;

			let squishPx = jelly.planted ? (jelly.squish * 20.0) : 0.0;
			let jellyDrawRect = {x:jelly.x - cameraX - jellyOffsetX,y:jelly.currentY - jellyOffsetY + (jelly.planted ? 56.0 : 0.0) + squishPx,w:JELLY_DRAW_WIDTH,h:JELLY_DRAW_HEIGHT - squishPx};
			SDL_RenderTexture(renderer, activeJellyTex, null, jellyDrawRect);
		}
	}
function RenderForegroundEntities(renderer, currentScene, cameraX)
	{
		// TELESCOPE FISH //
		if (currentScene == 0 && !fishRemoved)
		{
			let showHappy = fishRewardGiven && (fishPostGiftTimer > 0.0);
			let activeFishTexture = showHappy ? fishHappyTexture : fishTexture;
			let fishCol = showHappy ? fishCurrentFrame : (fishCurrentFrame % 5);
			let fishRow = showHappy ? 0 : (Math.floor(fishCurrentFrame / 5));

			let fishSrcRect = {x:fishCol * FISH_FRAME_WIDTH,y:fishRow * FISH_FRAME_HEIGHT,w:FISH_FRAME_WIDTH,h:FISH_FRAME_HEIGHT};
			let fishOffsetX = (FISH_DRAW_WIDTH - FISH_HITBOX_WIDTH) * 0.5;
			let fishOffsetY = FISH_DRAW_HEIGHT - FISH_HITBOX_HEIGHT;

			let fishDrawRect = {x:fishX - cameraX - fishOffsetX,y:FISH_Y - fishOffsetY + 24.0,w:FISH_DRAW_WIDTH,h:FISH_DRAW_HEIGHT};
			let fishFlip = (!showHappy && !fishFacingLeft) ? SDL_FLIP_HORIZONTAL : SDL_FLIP_NONE;
			SDL_RenderTextureRotated(renderer, activeFishTexture, fishSrcRect, fishDrawRect, 0.0, null, fishFlip);
		}

		// GOLD GEARS //
		let gearSrcRect = {x:gearCurrentFrame * GEAR_FRAME_SIZE,y:0.0,w:GEAR_FRAME_SIZE,h:GEAR_FRAME_SIZE};

		for (const effect of collectingGears)
		{
			let dstRect = {x:effect.screenX - (effect.size * 0.5),y:effect.screenY - (effect.size * 0.5),w:effect.size,h:effect.size};

			// GOLD GLOW //
			SDL_SetTextureBlendMode(gearTexture, SDL_BLENDMODE_ADD);
			SDL_SetTextureColorMod(gearTexture, 255, 215, 40);
			SDL_SetTextureAlphaMod(gearTexture, 190);

			const offsets = [ [ -3.0, 0.0 ], [ 3.0, 0.0 ], [ 0.0, -3.0 ], [ 0.0, 3.0 ] ];
			for (let i = 0; i < 4; ++i)
			{
				let glowRect = {x:dstRect.x + offsets[i][0],y:dstRect.y + offsets[i][1],w:dstRect.w,h:dstRect.h};
				SDL_RenderTexture(renderer, gearTexture, gearSrcRect, glowRect);
			}

			// GOLD GEAR //
			SDL_SetTextureBlendMode(gearTexture, SDL_BLENDMODE_BLEND);
			SDL_SetTextureColorMod(gearTexture, 255, 225, 90);
			SDL_SetTextureAlphaMod(gearTexture, 255);
			SDL_RenderTexture(renderer, gearTexture, gearSrcRect, dstRect);
			SDL_SetTextureColorMod(gearTexture, 255, 255, 255);
		}
	}

	
