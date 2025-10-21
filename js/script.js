class ShapeManager {
    constructor() {
        this.shapesContainer = document.getElementById('shapesContainer');
        this.shapeCountElement = document.getElementById('shapeCount');
        this.addBtn = document.getElementById('addBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.shapeButtons = document.querySelectorAll('.shape-btn');
        
        this.selectedShapeType = 'square';
        this.shapes = [];
        this.selectedShape = null;
        
        this.init();
    }
    
    init() {
        // Инициализация обработчиков событий
        this.addBtn.addEventListener('click', () => this.addShape());
        this.clearBtn.addEventListener('click', () => this.clearAllShapes());
        
        // Обработчики для кнопок выбора типа фигуры
        this.shapeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveShapeType(e.target);
            });
        });
        
        // Обработчик клика по контейнеру для снятия выделения
        this.shapesContainer.addEventListener('click', (e) => {
            if (e.target === this.shapesContainer) {
                this.deselectShape();
            }
        });
        
        this.updateShapeCount();
    }
    
    setActiveShapeType(button) {
        // Снимаем активный класс со всех кнопок
        this.shapeButtons.forEach(btn => btn.classList.remove('active'));
        
        // Добавляем активный класс нажатой кнопке
        button.classList.add('active');
        
        // Устанавливаем выбранный тип фигуры
        this.selectedShapeType = button.id.replace('Btn', '');
    }
    
    addShape() {
        const shape = this.createShape();
        this.shapes.push(shape);
        this.shapesContainer.appendChild(shape.element);
        this.updateShapeCount();
    }
    
    createShape() {
        const size = this.getRandomSize();
        const position = this.getRandomPosition(size);
        const id = Date.now() + Math.random();
        
        const shape = {
            id: id,
            type: this.selectedShapeType,
            element: document.createElement('div'),
            size: size,
            position: position
        };
        
        this.setupShapeElement(shape);
        return shape;
    }
    
    setupShapeElement(shape) {
        const element = shape.element;
        element.className = `shape ${shape.type}`;
        element.dataset.id = shape.id;
        
        // Устанавливаем размеры и позицию
        if (shape.type === 'triangle') {
            element.style.width = '0';
            element.style.height = '0';
            element.style.borderLeft = `${shape.size/2}px solid transparent`;
            element.style.borderRight = `${shape.size/2}px solid transparent`;
            element.style.borderBottom = `${shape.size * 0.866}px solid #2ecc71`;
        } else {
            element.style.width = `${shape.size}px`;
            element.style.height = `${shape.size}px`;
        }
        
        element.style.left = `${shape.position.x}px`;
        element.style.top = `${shape.position.y}px`;
        
        // Обработчики событий
        element.addEventListener('click', (e) => {
            e.stopPropagation();
            this.selectShape(shape);
        });
        
        element.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            this.removeShape(shape);
        });
    }
    
    selectShape(shape) {
        // Снимаем выделение с предыдущей фигуры
        this.deselectShape();
        
        // Выделяем новую фигуру
        shape.element.classList.add('selected');
        this.selectedShape = shape;
    }
    
    deselectShape() {
        if (this.selectedShape) {
            this.selectedShape.element.classList.remove('selected');
            this.selectedShape = null;
        }
    }
    
    removeShape(shape) {
        // Удаляем элемент из DOM
        shape.element.remove();
        
        // Удаляем из массива
        const index = this.shapes.findIndex(s => s.id === shape.id);
        if (index > -1) {
            this.shapes.splice(index, 1);
        }
        
        // Если удаляемая фигура была выделена, снимаем выделение
        if (this.selectedShape && this.selectedShape.id === shape.id) {
            this.selectedShape = null;
        }
        
        this.updateShapeCount();
    }
    
    clearAllShapes() {
        // Удаляем все элементы из DOM
        while (this.shapesContainer.firstChild) {
            this.shapesContainer.removeChild(this.shapesContainer.firstChild);
        }
        
        // Очищаем массив
        this.shapes = [];
        this.selectedShape = null;
        
        this.updateShapeCount();
    }
    
    getRandomSize() {
        // Размер от 50 до 150 пикселей
        return Math.floor(Math.random() * 100) + 50;
    }
    
    getRandomPosition(size) {
        const containerRect = this.shapesContainer.getBoundingClientRect();
        const maxX = containerRect.width - size;
        const maxY = containerRect.height - size;
        
        // Для треугольника учитываем высоту
        const actualHeight = this.selectedShapeType === 'triangle' ? size * 0.866 : size;
        const adjustedMaxY = containerRect.height - actualHeight;
        
        return {
            x: Math.floor(Math.random() * maxX),
            y: Math.floor(Math.random() * adjustedMaxY)
        };
    }
    
    updateShapeCount() {
        this.shapeCountElement.textContent = this.shapes.length;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new ShapeManager();
});