/**
 * Freelancer Invoice Generator
 * Application State Management
 */

// Global invoice state object
let invoiceState = null;

/**
 * Generates a unique ID for line items
 * @returns {string} Unique identifier
 */
function generateUniqueId() {
  return `item-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Initializes the application state with default values
 * Creates a fresh invoice state object with empty fields
 * @returns {object} The initialized state object
 */
function initializeState() {
  invoiceState = {
    // Freelancer details (From section)
    from: {
      name: '',
      email: '',
      address: ''
    },
    // Client details (To section)
    to: {
      name: '',
      email: '',
      address: ''
    },
    // Invoice metadata
    invoiceNumber: '',
    invoiceDate: '',
    taxPercentage: 0,
    // Line items array
    items: [],
    // Calculated totals
    subtotal: 0,
    taxAmount: 0,
    total: 0
  };
  
  return invoiceState;
}

/**
 * Updates a specific property in the state object
 * Supports nested property paths using dot notation (e.g., 'from.name')
 * @param {string} path - The property path to update (e.g., 'from.name', 'taxPercentage')
 * @param {any} value - The new value to set
 */
function updateState(path, value) {
  if (!invoiceState) {
    throw new Error('State not initialized. Call initializeState() first.');
  }
  
  const keys = path.split('.');
  let current = invoiceState;
  
  // Navigate to the nested property
  for (let i = 0; i < keys.length - 1; i++) {
    if (current[keys[i]] === undefined) {
      throw new Error(`Invalid state path: ${path}`);
    }
    current = current[keys[i]];
  }
  
  // Set the final property value
  const finalKey = keys[keys.length - 1];
  if (current[finalKey] === undefined && keys.length > 1) {
    throw new Error(`Invalid state path: ${path}`);
  }
  
  current[finalKey] = value;
}

/**
 * Retrieves the current application state
 * @returns {object} The current invoice state object
 */
function getState() {
  if (!invoiceState) {
    throw new Error('State not initialized. Call initializeState() first.');
  }
  
  return invoiceState;
}

/**
 * Saves the current invoice template to localStorage
 * Persists all invoice data for later retrieval
 * @returns {boolean} True if save was successful, false otherwise
 */
function saveTemplate() {
  try {
    if (!invoiceState) {
      throw new Error('State not initialized. Cannot save template.');
    }
    
    // Serialize state to JSON
    const serialized = JSON.stringify(invoiceState);
    
    // Save to localStorage
    localStorage.setItem('invoiceTemplate', serialized);
    
    console.log('Template saved successfully');
    return true;
  } catch (error) {
    // Handle localStorage unavailable or quota exceeded
    console.error('Failed to save template:', error);
    
    if (error.name === 'QuotaExceededError') {
      alert('Unable to save template: Storage quota exceeded. Please clear some space.');
    } else if (error.message.includes('localStorage')) {
      alert('Unable to save template: localStorage is not available.');
    } else {
      alert('Unable to save template: An error occurred.');
    }
    
    return false;
  }
}

/**
 * Loads a saved invoice template from localStorage
 * Retrieves and restores previously saved invoice data
 * @returns {boolean} True if load was successful, false otherwise
 */
function loadTemplate() {
  try {
    // Check if localStorage is available
    if (typeof localStorage === 'undefined') {
      console.warn('localStorage is not available');
      return false;
    }
    
    // Retrieve saved template
    const serialized = localStorage.getItem('invoiceTemplate');
    
    // If no saved template exists, return false
    if (!serialized) {
      console.log('No saved template found');
      return false;
    }
    
    // Parse JSON
    const loadedState = JSON.parse(serialized);
    
    // Validate loaded state structure
    if (!loadedState || typeof loadedState !== 'object' || Array.isArray(loadedState)) {
      throw new Error('Invalid template data structure');
    }
    
    // Restore state
    invoiceState = loadedState;
    
    // Populate form fields with loaded data
    populateFormFields();
    
    // Render the preview with loaded data
    renderInvoicePreview();
    
    console.log('Template loaded successfully');
    return true;
  } catch (error) {
    // Handle corrupted data or parse errors
    console.error('Failed to load template:', error);
    
    if (error instanceof SyntaxError) {
      console.warn('Corrupted template data detected. Clearing and starting fresh.');
      // Clear corrupted data
      try {
        localStorage.removeItem('invoiceTemplate');
      } catch (e) {
        // Ignore errors when clearing
      }
    } else {
      console.warn('Error loading template:', error.message);
    }
    
    return false;
  }
}

/**
 * Populates form fields with data from the current state
 * Used after loading a template to update the UI
 */
function populateFormFields() {
  if (!invoiceState) {
    return;
  }
  
  // Populate freelancer details
  const freelancerName = document.getElementById('freelancer-name');
  if (freelancerName) freelancerName.value = invoiceState.from.name || '';
  
  const freelancerEmail = document.getElementById('freelancer-email');
  if (freelancerEmail) freelancerEmail.value = invoiceState.from.email || '';
  
  const freelancerAddress = document.getElementById('freelancer-address');
  if (freelancerAddress) freelancerAddress.value = invoiceState.from.address || '';
  
  // Populate client details
  const clientName = document.getElementById('client-name');
  if (clientName) clientName.value = invoiceState.to.name || '';
  
  const clientEmail = document.getElementById('client-email');
  if (clientEmail) clientEmail.value = invoiceState.to.email || '';
  
  const clientAddress = document.getElementById('client-address');
  if (clientAddress) clientAddress.value = invoiceState.to.address || '';
  
  // Populate invoice metadata
  const invoiceNumber = document.getElementById('invoice-number');
  if (invoiceNumber) invoiceNumber.value = invoiceState.invoiceNumber || '';
  
  const invoiceDate = document.getElementById('invoice-date');
  if (invoiceDate) invoiceDate.value = invoiceState.invoiceDate || '';
  
  const taxPercentage = document.getElementById('tax-percentage');
  if (taxPercentage) taxPercentage.value = invoiceState.taxPercentage || '';
  
  // Clear existing line items in the DOM
  const lineItemsContainer = document.getElementById('line-items-container');
  if (lineItemsContainer) {
    lineItemsContainer.innerHTML = '';
  }
  
  // Populate line items
  if (invoiceState.items && invoiceState.items.length > 0) {
    invoiceState.items.forEach(item => {
      addLineItemRow(item);
    });
  }
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of toast ('success', 'error', 'info')
 */
function showToast(message, type = 'info') {
  // Create toast container if it doesn't exist
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    toastContainer.setAttribute('aria-live', 'polite');
    toastContainer.setAttribute('aria-atomic', 'true');
    document.body.appendChild(toastContainer);
  }
  
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.setAttribute('role', 'status');
  
  // Add to container
  toastContainer.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Remove after delay
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Initialize state when the script loads
document.addEventListener('DOMContentLoaded', () => {
  initializeState();
  
  // Try to load saved template
  const loaded = loadTemplate();
  
  // If no template was loaded, render the empty state
  if (!loaded) {
    renderInvoicePreview();
  } else {
    showToast('Template loaded successfully', 'success');
  }
  
  setupEventListeners();
  console.log('Invoice Generator initialized');
});

/**
 * Calculation Engine
 * Functions for computing invoice amounts
 */

/**
 * Calculates the amount for a single line item
 * @param {number} quantity - The quantity of items
 * @param {number} rate - The rate per item
 * @returns {number} The calculated amount (quantity * rate)
 */
function calculateLineAmount(quantity, rate) {
  const qty = Number(quantity) || 0;
  const rt = Number(rate) || 0;
  return qty * rt;
}

/**
 * Calculates the subtotal from an array of line items
 * @param {Array} items - Array of line item objects with amount property
 * @returns {number} The sum of all line item amounts
 */
function calculateSubtotal(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }
  
  return items.reduce((sum, item) => {
    const amount = Number(item.amount) || 0;
    return sum + amount;
  }, 0);
}

/**
 * Calculates the tax amount based on subtotal and tax percentage
 * @param {number} subtotal - The subtotal amount
 * @param {number} taxPercentage - The tax percentage (e.g., 10 for 10%)
 * @returns {number} The calculated tax amount
 */
function calculateTax(subtotal, taxPercentage) {
  const sub = Number(subtotal) || 0;
  const taxPct = Number(taxPercentage) || 0;
  return sub * (taxPct / 100);
}

/**
 * Calculates the final total by adding subtotal and tax amount
 * @param {number} subtotal - The subtotal amount
 * @param {number} taxAmount - The tax amount
 * @returns {number} The final total (subtotal + taxAmount)
 */
function calculateTotal(subtotal, taxAmount) {
  const sub = Number(subtotal) || 0;
  const tax = Number(taxAmount) || 0;
  return sub + tax;
}

/**
 * Formats a monetary value with exactly two decimal places
 * @param {number} value - The monetary value to format
 * @returns {string} The formatted value with two decimal places
 */
function formatMoney(value) {
  const num = Number(value) || 0;
  return num.toFixed(2);
}

/**
 * Recalculates all invoice amounts in a cascade
 * Updates line item amounts, subtotal, tax amount, and total
 * Modifies the invoiceState object directly
 */
function recalculateAll() {
  if (!invoiceState) {
    throw new Error('State not initialized. Call initializeState() first.');
  }
  
  // Recalculate each line item amount
  invoiceState.items.forEach(item => {
    item.amount = calculateLineAmount(item.quantity, item.rate);
  });
  
  // Calculate subtotal from all line items
  invoiceState.subtotal = calculateSubtotal(invoiceState.items);
  
  // Calculate tax amount
  invoiceState.taxAmount = calculateTax(invoiceState.subtotal, invoiceState.taxPercentage);
  
  // Calculate final total
  invoiceState.total = calculateTotal(invoiceState.subtotal, invoiceState.taxAmount);
}

/**
 * DOM Manipulation and Rendering
 * Functions for updating the invoice preview
 */

/**
 * Updates the calculated fields (subtotal, tax, total) in the preview
 * Displays formatted monetary values with two decimal places
 */
function updateCalculatedFields() {
  if (!invoiceState) {
    return;
  }
  
  // Update subtotal
  const subtotalElement = document.getElementById('preview-subtotal');
  if (subtotalElement) {
    subtotalElement.textContent = `$${formatMoney(invoiceState.subtotal)}`;
  }
  
  // Update tax percentage display
  const taxPercentageElement = document.getElementById('preview-tax-percentage');
  if (taxPercentageElement) {
    taxPercentageElement.textContent = formatMoney(invoiceState.taxPercentage);
  }
  
  // Update tax amount
  const taxAmountElement = document.getElementById('preview-tax-amount');
  if (taxAmountElement) {
    taxAmountElement.textContent = `$${formatMoney(invoiceState.taxAmount)}`;
  }
  
  // Update total
  const totalElement = document.getElementById('preview-total');
  if (totalElement) {
    totalElement.textContent = `$${formatMoney(invoiceState.total)}`;
  }
}

/**
 * Renders the line items in the invoice preview table
 * Creates table rows for each line item with description, quantity, rate, and amount
 */
function renderLineItems() {
  if (!invoiceState) {
    return;
  }
  
  const lineItemsContainer = document.getElementById('preview-line-items');
  if (!lineItemsContainer) {
    return;
  }
  
  // Clear existing content
  lineItemsContainer.innerHTML = '';
  
  // If no items, show empty state
  if (invoiceState.items.length === 0) {
    const emptyRow = document.createElement('tr');
    emptyRow.className = 'empty-state';
    emptyRow.innerHTML = '<td colspan="4" class="text-center">No items added yet</td>';
    lineItemsContainer.appendChild(emptyRow);
    return;
  }
  
  // Render each line item
  invoiceState.items.forEach(item => {
    const row = document.createElement('tr');
    row.dataset.itemId = item.id;
    
    // Description cell
    const descCell = document.createElement('td');
    descCell.textContent = item.description || '-';
    row.appendChild(descCell);
    
    // Quantity cell
    const qtyCell = document.createElement('td');
    qtyCell.className = 'text-right';
    qtyCell.textContent = item.quantity || '0';
    row.appendChild(qtyCell);
    
    // Rate cell
    const rateCell = document.createElement('td');
    rateCell.className = 'text-right';
    rateCell.textContent = `$${formatMoney(item.rate)}`;
    row.appendChild(rateCell);
    
    // Amount cell
    const amountCell = document.createElement('td');
    amountCell.className = 'text-right';
    amountCell.textContent = `$${formatMoney(item.amount)}`;
    row.appendChild(amountCell);
    
    lineItemsContainer.appendChild(row);
  });
}

/**
 * Renders the complete invoice preview
 * Updates all sections: freelancer details, client details, metadata, line items, and totals
 */
function renderInvoicePreview() {
  if (!invoiceState) {
    return;
  }
  
  // Update freelancer details (From section)
  const freelancerName = document.getElementById('preview-freelancer-name');
  if (freelancerName) {
    freelancerName.textContent = invoiceState.from.name || '-';
  }
  
  const freelancerEmail = document.getElementById('preview-freelancer-email');
  if (freelancerEmail) {
    freelancerEmail.textContent = invoiceState.from.email || '-';
  }
  
  const freelancerAddress = document.getElementById('preview-freelancer-address');
  if (freelancerAddress) {
    freelancerAddress.textContent = invoiceState.from.address || '-';
  }
  
  // Update client details (To section)
  const clientName = document.getElementById('preview-client-name');
  if (clientName) {
    clientName.textContent = invoiceState.to.name || '-';
  }
  
  const clientEmail = document.getElementById('preview-client-email');
  if (clientEmail) {
    clientEmail.textContent = invoiceState.to.email || '-';
  }
  
  const clientAddress = document.getElementById('preview-client-address');
  if (clientAddress) {
    clientAddress.textContent = invoiceState.to.address || '-';
  }
  
  // Update invoice metadata
  const invoiceNumber = document.getElementById('preview-invoice-number');
  if (invoiceNumber) {
    invoiceNumber.textContent = invoiceState.invoiceNumber || '-';
  }
  
  const invoiceDate = document.getElementById('preview-invoice-date');
  if (invoiceDate) {
    if (invoiceState.invoiceDate) {
      // Format date for display
      const date = new Date(invoiceState.invoiceDate);
      invoiceDate.textContent = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } else {
      invoiceDate.textContent = '-';
    }
  }
  
  // Render line items
  renderLineItems();
  
  // Update calculated fields
  updateCalculatedFields();
}

/**
 * Adds a new line item row to the control panel
 * Creates input fields for description, quantity, and rate
 * @param {object} item - Optional line item object with id, description, quantity, rate
 * @returns {HTMLElement} The created line item row element
 */
function addLineItemRow(item = null) {
  const container = document.getElementById('line-items-container');
  if (!container) {
    return null;
  }
  
  // Create or use provided item
  const lineItem = item || {
    id: generateUniqueId(),
    description: '',
    quantity: 0,
    rate: 0,
    amount: 0
  };
  
  // Add to state if not already there
  if (!item) {
    invoiceState.items.push(lineItem);
  }
  
  // Create row element
  const row = document.createElement('div');
  row.className = 'line-item-row';
  row.dataset.itemId = lineItem.id;
  
  // Description input
  const descGroup = document.createElement('div');
  descGroup.className = 'form-group';
  const descLabel = document.createElement('label');
  descLabel.textContent = 'Description';
  descLabel.setAttribute('for', `desc-${lineItem.id}`);
  const descInput = document.createElement('input');
  descInput.type = 'text';
  descInput.id = `desc-${lineItem.id}`;
  descInput.placeholder = 'Service or product';
  descInput.value = lineItem.description || '';
  descInput.dataset.itemId = lineItem.id;
  descInput.dataset.field = 'description';
  descInput.setAttribute('aria-label', 'Line item description');
  descInput.required = true;
  descGroup.appendChild(descLabel);
  descGroup.appendChild(descInput);
  
  // Quantity input
  const qtyGroup = document.createElement('div');
  qtyGroup.className = 'form-group';
  const qtyLabel = document.createElement('label');
  qtyLabel.textContent = 'Quantity';
  qtyLabel.setAttribute('for', `qty-${lineItem.id}`);
  const qtyInput = document.createElement('input');
  qtyInput.type = 'number';
  qtyInput.id = `qty-${lineItem.id}`;
  qtyInput.placeholder = '0';
  qtyInput.min = '0';
  qtyInput.step = '1';
  qtyInput.value = lineItem.quantity || '';
  qtyInput.dataset.itemId = lineItem.id;
  qtyInput.dataset.field = 'quantity';
  qtyInput.setAttribute('aria-label', 'Line item quantity');
  qtyGroup.appendChild(qtyLabel);
  qtyGroup.appendChild(qtyInput);
  
  // Rate input
  const rateGroup = document.createElement('div');
  rateGroup.className = 'form-group';
  const rateLabel = document.createElement('label');
  rateLabel.textContent = 'Rate';
  rateLabel.setAttribute('for', `rate-${lineItem.id}`);
  const rateInput = document.createElement('input');
  rateInput.type = 'number';
  rateInput.id = `rate-${lineItem.id}`;
  rateInput.placeholder = '0.00';
  rateInput.min = '0';
  rateInput.step = '0.01';
  rateInput.value = lineItem.rate || '';
  rateInput.dataset.itemId = lineItem.id;
  rateInput.dataset.field = 'rate';
  rateInput.setAttribute('aria-label', 'Line item rate');
  rateGroup.appendChild(rateLabel);
  rateGroup.appendChild(rateInput);
  
  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-item-btn';
  removeBtn.textContent = 'Remove';
  removeBtn.dataset.itemId = lineItem.id;
  removeBtn.setAttribute('aria-label', `Remove line item ${lineItem.description || 'item'}`);
  
  // Assemble row
  row.appendChild(descGroup);
  row.appendChild(qtyGroup);
  row.appendChild(rateGroup);
  row.appendChild(removeBtn);
  
  container.appendChild(row);
  
  // Focus on the description input for new items
  if (!item) {
    setTimeout(() => {
      descInput.focus();
    }, 100);
  }
  
  return row;
}

/**
 * Removes a line item row from the control panel and state
 * @param {string} id - The unique ID of the line item to remove
 */
function removeLineItemRow(id) {
  if (!invoiceState) {
    return;
  }
  
  // Remove from state
  const itemIndex = invoiceState.items.findIndex(item => item.id === id);
  if (itemIndex !== -1) {
    invoiceState.items.splice(itemIndex, 1);
  }
  
  // Remove from DOM
  const container = document.getElementById('line-items-container');
  if (container) {
    const row = container.querySelector(`[data-item-id="${id}"]`);
    if (row) {
      // Add fade out animation
      row.classList.add('removing');
      setTimeout(() => {
        row.remove();
        // Recalculate and update preview
        recalculateAll();
        renderInvoicePreview();
      }, 300);
    }
  }
}

/**
 * Event Handlers and User Interactions
 * Functions for handling user input and interactions
 */

/**
 * Debounces a function call
 * @param {Function} func - The function to debounce
 * @param {number} delay - The delay in milliseconds
 * @returns {Function} The debounced function
 */
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Validates email format
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid, false otherwise
 */
function validateEmail(email) {
  if (!email) return true; // Empty is valid (optional field)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Shows validation feedback on an input
 * @param {HTMLElement} input - The input element
 * @param {boolean} isValid - Whether the input is valid
 * @param {string} message - The validation message
 */
function showValidationFeedback(input, isValid, message = '') {
  // Remove existing feedback
  const existingFeedback = input.parentElement.querySelector('.validation-feedback');
  if (existingFeedback) {
    existingFeedback.remove();
  }
  
  if (isValid) {
    input.classList.remove('invalid');
    input.classList.add('valid');
  } else {
    input.classList.remove('valid');
    input.classList.add('invalid');
    
    // Add feedback message
    if (message) {
      const feedback = document.createElement('span');
      feedback.className = 'validation-feedback';
      feedback.textContent = message;
      feedback.setAttribute('role', 'alert');
      input.parentElement.appendChild(feedback);
    }
  }
  
  // Remove validation classes after a delay
  setTimeout(() => {
    input.classList.remove('valid', 'invalid');
  }, 2000);
}

/**
 * Handles input changes for form fields
 * Updates state and triggers recalculation and preview update
 * @param {Event} event - The input change event
 */
function handleInputChange(event) {
  const target = event.target;
  const value = target.value;
  
  // Handle freelancer details
  if (target.id === 'freelancer-name') {
    updateState('from.name', value);
    renderInvoicePreview();
  } else if (target.id === 'freelancer-email') {
    const isValid = validateEmail(value);
    showValidationFeedback(target, isValid, isValid ? '' : 'Please enter a valid email address');
    if (isValid) {
      updateState('from.email', value);
      renderInvoicePreview();
    }
  } else if (target.id === 'freelancer-address') {
    updateState('from.address', value);
    renderInvoicePreview();
  }
  // Handle client details
  else if (target.id === 'client-name') {
    updateState('to.name', value);
    renderInvoicePreview();
  } else if (target.id === 'client-email') {
    const isValid = validateEmail(value);
    showValidationFeedback(target, isValid, isValid ? '' : 'Please enter a valid email address');
    if (isValid) {
      updateState('to.email', value);
      renderInvoicePreview();
    }
  } else if (target.id === 'client-address') {
    updateState('to.address', value);
    renderInvoicePreview();
  }
  // Handle invoice metadata
  else if (target.id === 'invoice-number') {
    updateState('invoiceNumber', value);
    renderInvoicePreview();
  } else if (target.id === 'invoice-date') {
    updateState('invoiceDate', value);
    renderInvoicePreview();
  } else if (target.id === 'tax-percentage') {
    const numValue = parseFloat(value);
    if (value && (isNaN(numValue) || numValue < 0 || numValue > 100)) {
      showValidationFeedback(target, false, 'Tax must be between 0 and 100');
      return;
    }
    showValidationFeedback(target, true);
    updateState('taxPercentage', numValue || 0);
    recalculateAll();
    renderInvoicePreview();
  }
  // Handle line item fields (using data attributes)
  else if (target.dataset.itemId && target.dataset.field) {
    const itemId = target.dataset.itemId;
    const field = target.dataset.field;
    const item = invoiceState.items.find(item => item.id === itemId);
    
    if (item) {
      if (field === 'description') {
        item.description = value;
      } else if (field === 'quantity') {
        const numValue = parseFloat(value);
        if (value && (isNaN(numValue) || numValue < 0)) {
          showValidationFeedback(target, false, 'Quantity must be 0 or greater');
          return;
        }
        showValidationFeedback(target, true);
        item.quantity = numValue || 0;
      } else if (field === 'rate') {
        const numValue = parseFloat(value);
        if (value && (isNaN(numValue) || numValue < 0)) {
          showValidationFeedback(target, false, 'Rate must be 0 or greater');
          return;
        }
        showValidationFeedback(target, true);
        item.rate = numValue || 0;
      }
      
      // Recalculate and update preview
      recalculateAll();
      renderInvoicePreview();
    }
  }
}

// Create debounced version for text inputs
const debouncedInputChange = debounce(handleInputChange, 300);

/**
 * Handles add item button clicks
 * Adds a new line item to the invoice
 */
function handleAddItem() {
  const row = addLineItemRow();
  recalculateAll();
  renderInvoicePreview();
  
  // Announce to screen readers
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = 'New line item added';
  document.body.appendChild(announcement);
  setTimeout(() => announcement.remove(), 1000);
}

/**
 * Handles remove item button clicks
 * Removes a line item from the invoice
 * @param {string} id - The unique ID of the line item to remove
 */
function handleRemoveItem(id) {
  removeLineItemRow(id);
  
  // Announce to screen readers
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = 'Line item removed';
  document.body.appendChild(announcement);
  setTimeout(() => announcement.remove(), 1000);
}

/**
 * Sets up all event listeners for the application
 * Attaches listeners to form inputs, buttons, and uses event delegation for dynamic elements
 */
function setupEventListeners() {
  // Freelancer details inputs
  const freelancerName = document.getElementById('freelancer-name');
  const freelancerEmail = document.getElementById('freelancer-email');
  const freelancerAddress = document.getElementById('freelancer-address');
  
  if (freelancerName) freelancerName.addEventListener('input', debouncedInputChange);
  if (freelancerEmail) freelancerEmail.addEventListener('input', handleInputChange);
  if (freelancerAddress) freelancerAddress.addEventListener('input', debouncedInputChange);
  
  // Client details inputs
  const clientName = document.getElementById('client-name');
  const clientEmail = document.getElementById('client-email');
  const clientAddress = document.getElementById('client-address');
  
  if (clientName) clientName.addEventListener('input', debouncedInputChange);
  if (clientEmail) clientEmail.addEventListener('input', handleInputChange);
  if (clientAddress) clientAddress.addEventListener('input', debouncedInputChange);
  
  // Invoice metadata inputs
  const invoiceNumber = document.getElementById('invoice-number');
  const invoiceDate = document.getElementById('invoice-date');
  const taxPercentage = document.getElementById('tax-percentage');
  
  if (invoiceNumber) invoiceNumber.addEventListener('input', debouncedInputChange);
  if (invoiceDate) invoiceDate.addEventListener('change', handleInputChange);
  if (taxPercentage) taxPercentage.addEventListener('input', handleInputChange);
  
  // Add item button
  const addItemBtn = document.getElementById('add-item-btn');
  if (addItemBtn) {
    addItemBtn.addEventListener('click', handleAddItem);
  }
  
  // Event delegation for dynamically added line items
  const lineItemsContainer = document.getElementById('line-items-container');
  if (lineItemsContainer) {
    // Handle input changes in line item fields
    lineItemsContainer.addEventListener('input', (event) => {
      if (event.target.dataset.itemId && event.target.dataset.field) {
        handleInputChange(event);
      }
    });
    
    // Handle remove button clicks
    lineItemsContainer.addEventListener('click', (event) => {
      if (event.target.classList.contains('remove-item-btn')) {
        const itemId = event.target.dataset.itemId;
        if (itemId) {
          handleRemoveItem(itemId);
        }
      }
    });
  }
  
  // Save template button
  const saveTemplateBtn = document.getElementById('save-template-btn');
  if (saveTemplateBtn) {
    saveTemplateBtn.addEventListener('click', () => {
      const success = saveTemplate();
      if (success) {
        // Show success feedback to user
        const originalText = saveTemplateBtn.textContent;
        saveTemplateBtn.textContent = '✓ Saved!';
        saveTemplateBtn.classList.add('success');
        showToast('Template saved successfully', 'success');
        setTimeout(() => {
          saveTemplateBtn.textContent = originalText;
          saveTemplateBtn.classList.remove('success');
        }, 2000);
      } else {
        showToast('Failed to save template', 'error');
      }
    });
  }
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + S to save template
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
      event.preventDefault();
      if (saveTemplateBtn) {
        saveTemplateBtn.click();
      }
    }
    
    // Ctrl/Cmd + P to download PDF
    if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
      event.preventDefault();
      const downloadPdfBtn = document.getElementById('download-pdf-btn');
      if (downloadPdfBtn) {
        downloadPdfBtn.click();
      }
    }
  });
  
  // Download PDF button
  const downloadPdfBtn = document.getElementById('download-pdf-btn');
  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', handleDownloadPDF);
  }
}

/**
 * PDF Generation Module
 * Functions for converting invoice preview to PDF
 */

/**
 * Configures html2pdf.js options for PDF generation
 * @returns {object} Configuration object for html2pdf.js
 */
function configurePDFOptions() {
  const filename = `invoice-${invoiceState.invoiceNumber || 'draft'}.pdf`;
  
  return {
    margin: 10,
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
}

/**
 * Generates and downloads a PDF from the invoice preview
 * Converts the invoice preview HTML to PDF using html2pdf.js
 * @returns {Promise<boolean>} True if PDF generation was successful, false otherwise
 */
async function generatePDF() {
  try {
    // Check if html2pdf is available
    if (typeof html2pdf === 'undefined') {
      throw new Error('html2pdf.js library is not loaded');
    }
    
    // Get the invoice preview element
    const element = document.getElementById('invoice-preview');
    if (!element) {
      throw new Error('Invoice preview element not found');
    }
    
    // Configure PDF options
    const options = configurePDFOptions();
    
    // Generate and download PDF
    await html2pdf().set(options).from(element).save();
    
    console.log('PDF generated successfully');
    return true;
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    
    // Display user-friendly error message
    if (error.message.includes('html2pdf')) {
      alert('Unable to generate PDF: PDF library failed to load. Please refresh the page and try again.');
    } else {
      alert('Unable to generate PDF: An error occurred. Please try again.');
    }
    
    return false;
  }
}

/**
 * Handles the download PDF button click
 * Shows loading state during PDF generation
 */
async function handleDownloadPDF() {
  const downloadBtn = document.getElementById('download-pdf-btn');
  
  if (!downloadBtn) {
    return;
  }
  
  // Store original button text
  const originalText = downloadBtn.textContent;
  
  try {
    // Disable button and show loading state
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Generating PDF...';
    downloadBtn.classList.add('loading');
    
    // Generate PDF
    await generatePDF();
    
    // Show success feedback
    downloadBtn.textContent = '✓ Downloaded!';
    downloadBtn.classList.remove('loading');
    downloadBtn.classList.add('success');
    setTimeout(() => {
      downloadBtn.textContent = originalText;
      downloadBtn.classList.remove('success');
    }, 2000);
  } catch (error) {
    console.error('Error in handleDownloadPDF:', error);
    downloadBtn.textContent = originalText;
    downloadBtn.classList.remove('loading');
  } finally {
    // Re-enable button
    downloadBtn.disabled = false;
  }
}
