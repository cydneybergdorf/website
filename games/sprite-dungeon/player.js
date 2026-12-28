
	// TEXTURES //
	let playerIdleRightTexture = null;
	let playerIdleLeftTexture = null;
	let playerRunRightTexture = null;
	let playerRunLeftTexture = null;
	let playerJumpTexture = null;

	// SETTINGS //
	const PLAYER_FRAME_SIZE = 256.0;
	const PLAYER_FRAME_DURATION = 0.10;
	const BASE_MOVE_SPEED = 250.0;
	const BOOST_MOVE_SPEED = 400.0;
function InitializePlayer(renderer)
	{
		playerIdleRightTexture = LoadTexture(renderer, "Assets/turtle_goat_idle_right.bmp");
		playerIdleLeftTexture = LoadTexture(renderer, "Assets/turtle_goat_idle_left.bmp");
		playerRunRightTexture = LoadTexture(renderer, "Assets/turtle_goat_run_right.bmp");
		playerRunLeftTexture = LoadTexture(renderer, "Assets/turtle_goat_run_left.bmp");
		playerJumpTexture = LoadTexture(renderer, "Assets/turtle_goat_jump.bmp");

		return playerIdleRightTexture != null && playerIdleLeftTexture != null &&
			playerRunRightTexture != null && playerRunLeftTexture != null &&
			playerJumpTexture != null;
	}

	function ResetPlayer(player){Object.assign(player,newPlayer());}
function UpdatePlayer(player, currentScene, keys, deltaSeconds)
	{
		player.portalCooldown = Math.max(0.0, player.portalCooldown - deltaSeconds);
		player.speedBoostTimer = Math.max(0.0, player.speedBoostTimer - deltaSeconds);
		player.damageCooldown = Math.max(0.0, player.damageCooldown - deltaSeconds);

		// MOVEMENT //
		player.moveDirection = {x:0.0,y:0.0};

		if (keys[SDL_SCANCODE_A])
		{
			player.moveDirection.x -= 1.0;
			player.facingRight = false;
			player.hasMoved = true;
		}
		if (keys[SDL_SCANCODE_D])
		{
			player.moveDirection.x += 1.0;
			player.facingRight = true;
			player.hasMoved = true;
		}

		let previousX = player.position.x;
		let moveSpeed = (player.speedBoostTimer > 0.0) ? BOOST_MOVE_SPEED : BASE_MOVE_SPEED;
		player.position.x += player.moveDirection.x * moveSpeed * deltaSeconds; player.position.y += player.moveDirection.y * moveSpeed * deltaSeconds;

		// HORIZONTAL COLLISION //
		ResolveHorizontalWorldCollision(currentScene, player.position, previousX);
		ResolvePlantedJellyCollision(currentScene, player.position, previousX);

		// JUMPING //
		let jumpHeld = keys[SDL_SCANCODE_W] || keys[SDL_SCANCODE_SPACE];
		let jumpJustPressed = jumpHeld && !player.jumpPressedLastFrame;

		if (jumpJustPressed)
		{
			player.hasMoved = true;
			if (player.jumpsRemaining > 0)
			{
				player.velocity.y = -500.0;
				player.jumpsRemaining--;
			}
		}

		player.jumpPressedLastFrame = jumpHeld;

		// GRAVITY //
		let previousY = player.position.y;
		let gravity = 1200.0;
		player.velocity.y += gravity * deltaSeconds;
		player.position.x += player.velocity.x * deltaSeconds; player.position.y += player.velocity.y * deltaSeconds;

		// VERTICAL COLLISION //
		player.grounded = false;
		ResolveVerticalWorldCollision(currentScene, player.position, player.velocity, previousY, player);

		// WORLD BOUNDARY //
		player.position.x = clamp(player.position.x, 0.0, GetSceneWidth(currentScene) - PLAYER_WIDTH);

		// ANIMATION //
		let nextState = PlayerAnimState.Idle;
		if (!player.grounded)
		{
			nextState = PlayerAnimState.Jump;
		}
		else if (player.moveDirection.x != 0.0)
		{
			nextState = PlayerAnimState.Run;
		}

		if (nextState != player.animState)
		{
			player.animState = nextState;
			player.animTimer = 0.0;
			player.currentFrame = 0;
		}

		if (player.animState == PlayerAnimState.Run)
		{
			player.animTimer += deltaSeconds;
			if (player.animTimer >= PLAYER_FRAME_DURATION)
			{
				player.animTimer -= PLAYER_FRAME_DURATION;
				player.currentFrame = (player.currentFrame + 1) % 4;
			}
		}
	}
function RenderPlayer(renderer, player, cameraX, gameState)
	{
		if (gameState == GameState.Won)
		{
			return;
		}

		let activeDrawW = (player.animState == PlayerAnimState.Jump) ? (PLAYER_DRAW_WIDTH * 2.0) : PLAYER_DRAW_WIDTH;
		let activeDrawH = (player.animState == PlayerAnimState.Jump) ? (PLAYER_DRAW_HEIGHT * 2.0) : PLAYER_DRAW_HEIGHT;
		let drawOffsetX = (activeDrawW - PLAYER_WIDTH) * 0.5;
		let drawOffsetY = activeDrawH - PLAYER_HEIGHT;

		let playerDrawRect = {x:player.position.x - cameraX - drawOffsetX,y:player.position.y - drawOffsetY,w:activeDrawW,h:activeDrawH};

		let activeTexture = player.facingRight ? playerIdleRightTexture : playerIdleLeftTexture;
		let srcRect = {x:0.0,y:0.0,w:PLAYER_FRAME_SIZE,h:PLAYER_FRAME_SIZE};
		let flip = SDL_FLIP_NONE;

		if (player.animState == PlayerAnimState.Run)
		{
			activeTexture = player.facingRight ? playerRunRightTexture : playerRunLeftTexture;
			srcRect.x = player.currentFrame * PLAYER_FRAME_SIZE;
		}
		else if (player.animState == PlayerAnimState.Jump)
		{
			activeTexture = playerJumpTexture;
			flip = player.facingRight ? SDL_FLIP_NONE : SDL_FLIP_HORIZONTAL;
		}

		// SPEED GLOW //
		if (player.speedBoostTimer > 0.0)
		{
			SDL_SetTextureBlendMode(activeTexture, SDL_BLENDMODE_ADD);
			SDL_SetTextureColorMod(activeTexture, 255, 230, 60);
			SDL_SetTextureAlphaMod(activeTexture, 175);

			const offsets = [
				[ -4.0, 0.0 ], [ 4.0, 0.0 ], [ 0.0, -4.0 ], [ 0.0, 4.0 ],
				[ -3.0, -3.0 ], [ 3.0, -3.0 ], [ -3.0, 3.0 ], [ 3.0, 3.0 ]
			];

			for (let i = 0; i < 8; ++i)
			{
				let glowRect = {x:playerDrawRect.x + offsets[i][0],y:playerDrawRect.y + offsets[i][1],w:playerDrawRect.w,h:playerDrawRect.h};
				SDL_RenderTextureRotated(renderer, activeTexture, srcRect, glowRect, 0.0, null, flip);
			}

			SDL_SetTextureBlendMode(activeTexture, SDL_BLENDMODE_BLEND);
			SDL_SetTextureColorMod(activeTexture, 255, 255, 255);
			SDL_SetTextureAlphaMod(activeTexture, 255);
		}

		SDL_RenderTextureRotated(renderer, activeTexture, srcRect, playerDrawRect, 0.0, null, flip);
	}

	
