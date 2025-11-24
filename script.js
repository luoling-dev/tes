// 获取DOM元素
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const restartBtn = document.getElementById('restartBtn');
const touchBtns = document.querySelectorAll('.touch-btn');

// 游戏配置
const gridSize = 20;
const tileSize = canvas.width / gridSize;

// 游戏状态
let snake = [];
let food = {};
let direction = '';
let nextDirection = '';
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameInterval;
let isGameRunning = false;
let isPaused = false;

// 更新最高分显示
highScoreElement.textContent = highScore;

// 初始化游戏
function initGame() {
    // 重置蛇的位置和长度
    snake = [
        { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) },
        { x: Math.floor(gridSize / 2) - 1, y: Math.floor(gridSize / 2) },
        { x: Math.floor(gridSize / 2) - 2, y: Math.floor(gridSize / 2) }
    ];
    
    // 初始方向为右
    direction = 'right';
    nextDirection = 'right';
    
    // 重置分数
    score = 0;
    scoreElement.textContent = score;
    
    // 生成食物
    generateFood();
    
    // 渲染初始状态
    drawGame();
}

// 生成食物
function generateFood() {
    let newFood;
    let onSnake;
    
    do {
        onSnake = false;
        newFood = {
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
        };
        
        // 检查食物是否生成在蛇身上
        for (let segment of snake) {
            if (segment.x === newFood.x && segment.y === newFood.y) {
                onSnake = true;
                break;
            }
        }
    } while (onSnake);
    
    food = newFood;
}

// 移动蛇
function moveSnake() {
    // 更新方向
    direction = nextDirection;
    
    // 获取蛇头位置
    const head = { x: snake[0].x, y: snake[0].y };
    
    // 根据方向移动蛇头
    switch (direction) {
        case 'up':
            head.y -= 1;
            break;
        case 'down':
            head.y += 1;
            break;
        case 'left':
            head.x -= 1;
            break;
        case 'right':
            head.x += 1;
            break;
    }
    
    // 将新头部添加到蛇身
    snake.unshift(head);
    
    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        // 增加分数
        score += 10;
        scoreElement.textContent = score;
        
        // 更新最高分
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore);
        }
        
        // 生成新食物
        generateFood();
    } else {
        // 如果没吃到食物，移除尾部
        snake.pop();
    }
}

// 检查碰撞
function checkCollision() {
    const head = snake[0];
    
    // 检查边界碰撞
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        return true;
    }
    
    // 检查自相碰撞
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    
    return false;
}

// 绘制游戏
function drawGame() {
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制蛇
    snake.forEach((segment, index) => {
        // 蛇头颜色不同
        if (index === 0) {
            ctx.fillStyle = '#4CAF50';
        } else {
            // 蛇身颜色渐变
            const colorIntensity = Math.floor(200 - (index * 10));
            ctx.fillStyle = `rgb(${colorIntensity}, 200, ${colorIntensity})`;
        }
        
        // 绘制蛇段
        ctx.fillRect(segment.x * tileSize, segment.y * tileSize, tileSize, tileSize);
        
        // 添加边框
        ctx.strokeStyle = '#333';
        ctx.strokeRect(segment.x * tileSize, segment.y * tileSize, tileSize, tileSize);
    });
    
    // 绘制食物
    ctx.fillStyle = '#f44336';
    ctx.fillRect(food.x * tileSize, food.y * tileSize, tileSize, tileSize);
    
    // 绘制食物边框
    ctx.strokeStyle = '#333';
    ctx.strokeRect(food.x * tileSize, food.y * tileSize, tileSize, tileSize);
    
    // 如果游戏暂停，显示暂停提示
    if (isPaused) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('游戏暂停', canvas.width / 2, canvas.height / 2);
    }
}

// 游戏循环
function gameLoop() {
    moveSnake();
    
    if (checkCollision()) {
        gameOver();
        return;
    }
    
    drawGame();
}

// 游戏结束
function gameOver() {
    clearInterval(gameInterval);
    isGameRunning = false;
    
    // 更新按钮状态
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    restartBtn.disabled = false;
    
    // 显示游戏结束信息
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '20px Arial';
    ctx.fillText(`最终得分: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
}

// 开始游戏
function startGame() {
    if (!isGameRunning) {
        initGame();
        isGameRunning = true;
        isPaused = false;
        
        // 设置游戏速度（根据分数调整）
        const gameSpeed = 150 - Math.min(score, 100);
        gameInterval = setInterval(gameLoop, gameSpeed);
        
        // 更新按钮状态
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        restartBtn.disabled = false;
    }
}

// 暂停游戏
function pauseGame() {
    if (isGameRunning) {
        if (isPaused) {
            // 继续游戏
            isPaused = false;
            pauseBtn.textContent = '暂停';
            // 重新开始游戏循环
            const gameSpeed = 150 - Math.min(score, 100);
            gameInterval = setInterval(gameLoop, gameSpeed);
        } else {
            // 暂停游戏
            isPaused = true;
            pauseBtn.textContent = '继续';
            clearInterval(gameInterval);
            drawGame(); // 重新绘制以显示暂停提示
        }
    }
}

// 重新开始游戏
function restartGame() {
    clearInterval(gameInterval);
    startGame();
}

// 处理方向键输入
function handleKeyDown(e) {
    // 防止方向键滚动页面
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
    }
    
    switch (e.key) {
        case 'ArrowUp':
            // 防止直接向上移动（如果当前方向是下）
            if (direction !== 'down') {
                nextDirection = 'up';
            }
            break;
        case 'ArrowDown':
            if (direction !== 'up') {
                nextDirection = 'down';
            }
            break;
        case 'ArrowLeft':
            if (direction !== 'right') {
                nextDirection = 'left';
            }
            break;
        case 'ArrowRight':
            if (direction !== 'left') {
                nextDirection = 'right';
            }
            break;
        case ' ':
            // 空格键暂停/继续
            if (isGameRunning) {
                pauseGame();
            }
            break;
    }
}

// 处理触摸控制
function handleTouchControl(btnDirection) {
    switch (btnDirection) {
        case 'up':
            if (direction !== 'down') {
                nextDirection = 'up';
            }
            break;
        case 'down':
            if (direction !== 'up') {
                nextDirection = 'down';
            }
            break;
        case 'left':
            if (direction !== 'right') {
                nextDirection = 'left';
            }
            break;
        case 'right':
            if (direction !== 'left') {
                nextDirection = 'right';
            }
            break;
    }
}

// 事件监听器
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
restartBtn.addEventListener('click', restartGame);

// 键盘控制
window.addEventListener('keydown', handleKeyDown);

// 触摸控制
touchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const direction = btn.getAttribute('data-direction');
        handleTouchControl(direction);
    });
});

// 防止页面刷新时丢失高分
window.addEventListener('beforeunload', () => {
    localStorage.setItem('snakeHighScore', highScore);
});

// 初始化画布
initGame();